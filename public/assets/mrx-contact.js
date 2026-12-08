
import { canSubmitEnquiry, submitEnquiry } from "./mrx-backend.js";

if (canSubmitEnquiry) {
  const wired = new WeakSet();

  function enableEnquiry() {
    const form = document.getElementById("general-enquiry");
    if (!form || wired.has(form)) return;
    wired.add(form);
    const status = form.querySelector("[role=status]");
    const button = form.querySelector("button[type=submit]");
    const offline = document.querySelector("[data-contact-offline]");
    if (offline) offline.hidden = true;
    form.hidden = false;
    let attempt;
    form.addEventListener("submit", async event => {
      event.preventDefault();
      if (button.disabled) return;
      const details = Object.fromEntries(Array.from(new FormData(form), ([key, value]) => [key, value.trim()]));
      if (!details.name || !details.email || !details.message) {
        status.textContent = "Please enter your name, email address and message.";
        return;
      }
      const snapshot = JSON.stringify(details);
      if (attempt?.snapshot !== snapshot) attempt = { snapshot, id: crypto.randomUUID() };
      button.disabled = true;
      status.textContent = "Sending your enquiry…";
      try {
        const reference = await submitEnquiry({ ...details, client_request_id: attempt.id });
        status.textContent = "Enquiry received. Reference: " + reference;
        for (const field of form.elements) field.disabled = true;
      } catch (error) {
        status.textContent = error instanceof Error ? error.message : "We couldn’t send your enquiry.";
        button.disabled = false;
      }
    });
  }

  enableEnquiry();
  new MutationObserver(enableEnquiry).observe(document.body, { childList: true, subtree: true });
}

