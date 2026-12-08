import { beforeEach, describe, expect, it } from "vitest";
import { createLocalMockClient } from "@/integrations/supabase/localMock";

describe("localMock dev fallback", () => {
  beforeEach(() => {
    localStorage.clear();
  });

  it("signs up, signs out, and signs in with customer and admin roles", async () => {
    const client = createLocalMockClient();

    const signUpRes = await client.auth.signUp({
      email: "rider@example.com",
      password: "Password1",
    });
    expect(signUpRes.error).toBeNull();
    expect(signUpRes.data.user?.email).toBe("rider@example.com");

    const rolesRes = await client
      .from("user_roles")
      .select("role")
      .eq("user_id", signUpRes.data.user!.id);
    expect(rolesRes.data).toEqual([{ role: "customer", id: expect.any(String), user_id: signUpRes.data.user!.id }]);

    await client.auth.signOut();

    const adminLogin = await client.auth.signInWithPassword({
      email: "admin@mrred.local",
      password: "any-password",
    });
    expect(adminLogin.error).toBeNull();
    const adminRoles = await client
      .from("user_roles")
      .select("role")
      .eq("user_id", adminLogin.data.user!.id);
    expect(adminRoles.data?.[0]?.role).toBe("super_admin");
  });

  it("supports bookings CRUD and nested vehicle joins for dashboard sections", async () => {
    const client = createLocalMockClient();
    const login = await client.auth.signInWithPassword({
      email: "customer@mrred.local",
      password: "password123",
    });
    const userId = login.data.user!.id;

    const invoices = await client
      .from("invoices")
      .select("id, invoice_number, service_records!inner(vehicles!inner(user_id))")
      .eq("service_records.vehicles.user_id", userId);
    expect(invoices.error).toBeNull();
    expect(invoices.data).toHaveLength(1);

    const created = await client
      .from("bookings")
      .insert({
        user_id: userId,
        service_type: "Oil Change",
        vehicle_type: "Bike",
        booking_date: "2026-12-20",
        booking_time: "10:00",
        pickup_location: "HSR Layout",
        estimated_price: 500,
        status: "pending",
      })
      .select("id")
      .single();
    expect(created.error).toBeNull();
    expect(created.data?.id).toBeTruthy();
  });
});
