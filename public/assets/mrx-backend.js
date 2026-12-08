
const configuration = window.MRX_BACKEND_CONFIG ?? {};

function readUrl(value) {
  if (typeof value !== "string" || !value.trim()) return null;
  try {
    const url = new URL(value, window.location.origin);
    const local = url.hostname === "127.0.0.1" || url.hostname === "localhost";
    return url.protocol === "https:" || (local && url.protocol === "http:") ? url : null;
  } catch {
    return null;
  }
}

const project = readUrl(configuration.supabaseUrl);
const key = typeof configuration.supabasePublishableKey === "string"
  ? configuration.supabasePublishableKey.trim()
  : "";
export const catalogConfigured = Boolean(project && key);
const booking = readUrl(configuration.guestBookingUrl);
const contact = readUrl(configuration.guestContactUrl);
export const canSubmitBooking = Boolean(booking);
export const canSubmitEnquiry = Boolean(contact);

function projectHeaders(url) {
  return project && url.origin === project.origin && key ? { apikey: key } : {};
}

async function listPublic(table, params) {
  if (!project || !key) throw new Error("The public Supabase connection is unavailable.");
  const url = new URL("/rest/v1/" + table, project.origin);
  url.search = new URLSearchParams(params).toString();
  const response = await fetch(url, { headers: projectHeaders(url) });
  if (!response.ok) throw new Error("The catalog is temporarily unavailable.");
  const rows = await response.json();
  if (!Array.isArray(rows)) throw new Error("The catalog returned an unexpected response.");
  return rows;
}

export const listServices = () => listPublic("services", {
  select: "name,category,price_car,price_bike,description", order: "sort_order.asc,name.asc", is_active: "eq.true",
});

export const listParts = () => listPublic("parts", { select: "name,price", order: "name.asc", is_active: "eq.true" });

export async function readPublicSettings() {
  const keys = ["shop_phone", "shop_email", "shop_whatsapp", "shop_map_url", "shop_address"];
  const rows = await listPublic("site_settings", {
    select: "setting_key,setting_value", setting_key: "in.(" + keys.join(",") + ")",
  });
  return Object.fromEntries(rows.filter(row => keys.includes(row?.setting_key)).map(row => [row.setting_key, row.setting_value]));
}

export const submitBooking = details => submitRequest(booking, details);
export const submitEnquiry = details => submitRequest(contact, details);

async function submitRequest(endpoint, details) {
  if (!endpoint) throw new Error("Online submission is currently unavailable.");
  const response = await fetch(endpoint, {
    method: "POST",
    headers: { ...projectHeaders(endpoint), "Content-Type": "application/json" },
    body: JSON.stringify(details),
  });
  if (response.status === 429) throw new Error("Too many requests. Wait a few minutes before trying again.");
  if (response.status === 422 && endpoint === booking) throw new Error("Check your name, Indian mobile number, pickup address and service details.");
  if (!response.ok) throw new Error("We couldn’t submit your request. Please try again.");
  const data = await response.json();
  if (typeof data?.reference !== "string" || !data.reference.trim()) {
    throw new Error("The service did not confirm receipt. Please contact us before submitting again.");
  }
  return data.reference;
}

