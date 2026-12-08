import { useEffect, useRef, useState, type FormEvent } from "react";
import { useSearchParams } from "react-router-dom";
import { toast } from "sonner";
import { supabase } from "@/integrations/supabase/client";
import { useAuth } from "@/hooks/useAuth";
import { Button } from "@/components/ui/button";
import { bookingNow, bookingSlots, indianPhone, isFutureSlot, validPhone } from "@/lib/booking";

const vehicles = ["Car", "Bike", "Scooter", "Electric Scooter", "Auto"];
const vehicleAliases: Record<string, string> = {
  "Four-Wheeler": "Car", "Two-Wheeler": "Bike", bike: "Bike", car: "Car", ev: "Electric Scooter",
};
const field = "mt-1 block w-full rounded-lg border border-border bg-background px-3 py-2 text-base";
type Service = { name: string; price_car: number; price_bike: number };

export default function BookingForm({ onBooked }: { onBooked?: () => void }) {
  const { user, profile } = useAuth();
  const [query] = useSearchParams();
  const initialVehicle = query.get("vehicle") ?? "";
  const requestedService = query.get("service")?.slice(0, 200).trim() || "";
  const [vehicle, setVehicle] = useState(vehicleAliases[initialVehicle] || (vehicles.includes(initialVehicle) ? initialVehicle : "Car"));
  const [services, setServices] = useState<Service[] | null>(null);
  const [catalogError, setCatalogError] = useState(false);
  const [selected, setSelected] = useState<string[]>([]);
  const [date, setDate] = useState("");
  const [time, setTime] = useState("");
  const [pickup, setPickup] = useState(query.get("area")?.slice(0, 500) || "");
  const [name, setName] = useState(profile?.name ?? "");
  const [phone, setPhone] = useState(profile?.mobile_number ?? "");
  const [details, setDetails] = useState([requestedService, query.get("model")?.slice(0, 120), query.get("urgency")?.slice(0, 80)].filter(Boolean).join(" / "));
  const [error, setError] = useState("");
  const [saving, setSaving] = useState(false);
  const requestId = useRef<{ payload: string; id: string }>();
  const submitting = useRef(false);
  const [today] = bookingNow();
  const availableSlots = bookingSlots.filter(slot => isFutureSlot(date, slot));

  useEffect(() => {
    if (!supabase) {
      setCatalogError(true);
      return;
    }
    let active = true;
    void supabase.from("services").select("name, price_car, price_bike").eq("is_active", true).order("sort_order")
      .then(({ data, error }) => {
        if (!active) return;
        setCatalogError(Boolean(error));
        setServices(data ?? []);
        const match = data?.find(service => service.name.toLowerCase() === requestedService.toLowerCase());
        if (match) setSelected([match.name]);
      });
    return () => { active = false; };
  }, [requestedService]);

  async function submit(event: FormEvent) {
    event.preventDefault();
    if (submitting.current) return;
    setError("");
    if (!user || !name.trim() || !validPhone(phone) || !pickup.trim()
      || (!selected.length && !details.trim()) || !isFutureSlot(date, time)) {
      setError("Enter valid contact and pickup details, a service or description, and a future time in Bengaluru.");
      return;
    }
    if (!supabase) {
      setError("Online booking is temporarily unavailable. Please call +91 98869 19869.");
      return;
    }
    const booking = {
      user_id: user.id,
      pickup_location: pickup.trim(),
      vehicle_type: vehicle, booking_date: date, booking_time: time,
      service_type: [...new Set([...selected, details.trim()].filter(Boolean))].join(", "),
      estimated_price: services?.filter(item => selected.includes(item.name)).reduce((sum, item) => sum + Number(vehicle === "Car" ? item.price_car : item.price_bike), 0) ?? 0,
      status: "pending",
    };
    const payload = JSON.stringify(booking);
    if (requestId.current?.payload !== payload) requestId.current = { payload, id: crypto.randomUUID() };
    const id = requestId.current.id;
    submitting.current = true;
    setSaving(true);
    try {
      if (name.trim() !== profile?.name || indianPhone(phone) !== profile?.mobile_number) {
        const { data, error } = await supabase.from("profiles").update({
          name: name.trim(), mobile_number: indianPhone(phone),
        }).eq("user_id", user.id).select("user_id").single();
        if (error || !data) throw error ?? new Error("Profile unavailable");
      }
      const { error: failure } = await supabase.from("bookings").insert({ ...booking, id });
      if (failure) {
        if (failure.code !== "23505") throw failure;
        const existing = await supabase.from("bookings").select("id").eq("id", id).eq("user_id", user.id).maybeSingle();
        if (existing.error || !existing.data) throw failure;
      }
      toast.success("Request received. Staff will confirm availability.");
      onBooked?.();
    } catch {
      setError("We couldn’t submit the request. Check your details and try again.");
    } finally {
      submitting.current = false;
      setSaving(false);
    }
  }

  return (
    <form className="glass-card space-y-5 rounded-2xl p-5 sm:p-8" onSubmit={submit}>
      <div className="grid gap-4 sm:grid-cols-2">
        <label>Contact name<input className={field} required maxLength={120} autoComplete="name" value={name} onChange={e => setName(e.target.value)} /></label>
        <label>Mobile number<input className={field} required maxLength={21} type="tel" autoComplete="tel" value={phone} onChange={e => setPhone(e.target.value)} /></label>
      </div>
      <label className="block">Pickup address and locality<textarea className={field} required maxLength={500} autoComplete="street-address" value={pickup} onChange={e => setPickup(e.target.value)} /></label>
      <label className="block">Vehicle type<select className={field} value={vehicle} onChange={e => setVehicle(e.target.value)}>{vehicles.map(item => <option key={item}>{item}</option>)}</select></label>
      <fieldset className="space-y-2">
        <legend className="font-semibold">Services</legend>
        {!services && <p role="status">Loading services…</p>}
        {catalogError && <p role="status">The service list is unavailable. You can describe the service below.</p>}
        {services?.map(item => (
          <label key={item.name} className="flex items-center gap-3">
            <input type="checkbox" checked={selected.includes(item.name)} onChange={e => setSelected(e.target.checked ? [...selected, item.name] : selected.filter(name => name !== item.name))} />
            <span>{item.name} <span className="text-muted-foreground">(estimate ₹{vehicle === "Car" ? item.price_car : item.price_bike})</span></span>
          </label>
        ))}
      </fieldset>
      <label className="block">Vehicle model, issue or other service<textarea className={field} maxLength={1000} value={details} onChange={e => setDetails(e.target.value)} /></label>
      <div className="grid gap-4 sm:grid-cols-2">
        <label>Preferred date<input className={field} type="date" min={today} required value={date} onChange={e => { setDate(e.target.value); setTime(""); }} /></label>
        <label>Preferred time (IST)<select className={field} required value={time} onChange={e => setTime(e.target.value)}>
          <option value="">{date && !availableSlots.length ? "Choose another date" : "Choose a time"}</option>
          {availableSlots.map(slot => <option key={slot}>{slot}</option>)}
        </select></label>
      </div>
      {error && <p role="alert" className="text-destructive">{error}</p>}
      <Button type="submit" disabled={saving}>{saving ? "Submitting…" : "Send booking request"}</Button>
      <p className="text-sm text-muted-foreground">This submits a request to the service team. They will confirm the time and quote.</p>
    </form>
  );
}
