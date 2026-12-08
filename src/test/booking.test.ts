
import { describe, expect, it } from "vitest";
import { bookingNow, bookingTarget, indianPhone, isFutureSlot, validPhone } from "@/lib/booking";

describe("booking requests", () => {
  it("uses Bengaluru dates and allows a future slot on the same date", () => {
    const now = new Date("2026-12-05T03:45:00Z");
    expect(bookingNow(now)).toEqual(["2026-12-05", "09:15"]);
    expect(isFutureSlot("2026-12-05", "09:30", now)).toBe(true);
    expect(isFutureSlot("2026-12-05", "09:00", now)).toBe(false);
    expect(isFutureSlot("2026-12-04", "16:30", now)).toBe(false);
    expect(isFutureSlot("2026-12-06", "07:15", now)).toBe(false);
  });

  it("normalizes a valid domestic mobile number", () => {
    expect(indianPhone("+91 98765 43210")).toBe("9876543210");
    expect(validPhone("98765-43210")).toBe(true);
    expect(validPhone("55555 43210")).toBe(false);
  });

  it("returns booking intent to an internal route", () => {
    expect(bookingTarget("?continue=booking&vehicle=Car&area=HSR+Layout")).toBe("/dashboard/book?vehicle=Car&area=HSR+Layout");
    expect(bookingTarget("?continue=https%3A%2F%2Fexample.com")).toBe("/dashboard");
  });
});

