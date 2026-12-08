
import { canSubmitBooking, submitBooking } from "./mrx-backend.js";

const query = new URLSearchParams(location.search);
const vehicle = query.get("vehicle")?.trim().slice(0, 120) ?? "";
const model = query.get("model")?.trim().slice(0, 120) ?? "";
const service = query.get("service")?.trim().slice(0, 200) ?? "";
const area = query.get("area")?.trim().slice(0, 180) ?? "";
const urgency = query.get("urgency")?.trim().slice(0, 80) ?? "";
const summary = document.querySelector("[data-request-summary]");
const options = [vehicle, model, service, area].filter(Boolean);
if (options.length && summary) {
  summary.textContent = options.join(" · ");
  summary.hidden = false;
}

const whatsappLink = document.querySelector('main a[href^="https://wa.me/"]');
if (options.length && whatsappLink) {
  const url = new URL(whatsappLink.href);
  url.searchParams.set("text", "Hi Mr Red, I would like to request service.\\n" + options.join(" / "));
  whatsappLink.href = url.href;
}

const form = document.getElementById("service-request");
if (form && canSubmitBooking) {
  const notice = document.querySelector("[data-request-offline]");
  if (notice) notice.hidden = true;
  form.hidden = false;
  form.elements.pickup.value = area;
  form.elements.details.value = [model, service].filter(Boolean).join(" / ");
  const status = form.querySelector("[role=status]");
  const button = form.querySelector("button[type=submit]");
  let attempt;
  form.addEventListener("submit", async event => {
    event.preventDefault();
    if (button.disabled) return;
    const fields = new FormData(form);
    const payload = { vehicle, model, service, area, urgency };
    for (const name of ["name", "phone", "pickup", "details"]) payload[name] = String(fields.get(name) ?? "").trim();
    if (!payload.name || !payload.phone || !payload.pickup || !payload.details) {
      status.textContent = "Please complete your contact, pickup and service details.";
      return;
    }
    const snapshot = JSON.stringify(payload);
    if (attempt?.snapshot !== snapshot) attempt = { snapshot, id: crypto.randomUUID() };
    button.disabled = true;
    status.textContent = "Sending your request…";
    try {
      const reference = await submitBooking({ ...payload, client_request_id: attempt.id });
      status.textContent = "Request received. Reference: " + reference;
      for (const field of form.elements) field.disabled = true;
    } catch (error) {
      status.textContent = error instanceof Error ? error.message : "We couldn’t submit your request.";
      button.disabled = false;
    }
  });
}

