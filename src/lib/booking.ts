const inBengaluru = new Intl.DateTimeFormat("sv-SE", {
  timeZone: "Asia/Kolkata", year: "numeric", month: "2-digit", day: "2-digit",
  hour: "2-digit", minute: "2-digit", hourCycle: "h23",
});

export const bookingNow = (at = new Date()) => inBengaluru.format(at).split(" ") as [string, string];
export const bookingSlots = [
  "09:00", "09:30", "10:00", "10:30", "11:00", "11:30",
  "14:00", "14:30", "15:00", "15:30", "16:00", "16:30",
];
export function isFutureSlot(date: string, time: string, at?: Date) {
  const [today, now] = bookingNow(at);
  return Boolean(date && bookingSlots.includes(time) && (date > today || (date === today && time > now)));
}

export function indianPhone(value: string) {
  return value.replace(/[\s-]/g, "").replace(/^(?:\+91|91)(?=[6-9]\d{9}$)/, "");
}

export const validPhone = (value: string) => /^[6-9]\d{9}$/.test(indianPhone(value));

export function bookingTarget(search: string) {
  const query = new URLSearchParams(search);
  if (query.get("continue") !== "booking") return "/dashboard";
  query.delete("continue");
  const details = query.toString();
  return "/dashboard/book" + (details ? "?" + details : "");
}
