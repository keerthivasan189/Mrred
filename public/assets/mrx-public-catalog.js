
import { catalogConfigured, listParts, listServices, readPublicSettings } from "./mrx-backend.js";

const currency = new Intl.NumberFormat("en-IN", { style: "currency", currency: "INR", maximumFractionDigits: 2 });
const lists = new Map();
const rendered = new WeakSet();
const updatedLinks = new WeakSet();
const originalPhone = "919886919869";
const originalEmail = "mrredosbservice@gmail.com";
const originalMap = "https://maps.app.goo.gl/QJCsnfeVUYQs7RYR9";

function clean(value) {
  return typeof value === "string" ? value.trim() : "";
}

function element(tag, content, className) {
  const node = document.createElement(tag);
  if (content) node.textContent = content;
  if (className) node.className = className;
  return node;
}

function price(value) {
  if (value == null || String(value).trim() === "") return "";
  const amount = Number(value);
  return Number.isFinite(amount) && amount > 0 ? currency.format(amount) : "";
}

function renderRows(section, rows, kind) {
  const list = section.querySelector("[data-catalog-results]");
  const status = section.querySelector("[data-catalog-status]");
  const cards = document.createDocumentFragment();
  for (const row of rows) {
    const name = clean(row?.name);
    if (!name) continue;
    const card = element("li", "", "mrx-catalog-item");
    card.append(element("h3", name));
    if (kind === "services") {
      const category = clean(row.category).toLowerCase();
      const car = category === "bike" ? "" : price(row.price_car);
      const bike = category === "car" ? "" : price(row.price_bike);
      const amounts = [car && "Car " + car, bike && "Bike " + bike].filter(Boolean);
      const description = clean(row.description);
      if (description) card.append(element("p", description));
      card.append(element("p", amounts.length ? "Listed estimate · " + amounts.join(" / ") : "Ask for an estimate"));
      const link = element("a", "Request service");
      link.href = "/portal/dashboard/book?" + new URLSearchParams({ service: name });
      card.append(link);
    } else {
      card.append(element("p", price(row.price) || "Ask for a price"));
      const link = element("a", "Ask about this part");
      link.href = "/portal/dashboard/book?" + new URLSearchParams({ service: "Parts enquiry: " + name });
      card.append(link);
    }
    cards.append(card);
  }
  const count = cards.childElementCount;
  list.replaceChildren(cards);
  status.textContent = count ? "" : (kind === "services" ? "No services are currently listed. Contact the team for options." : "No parts are currently listed. Contact the team for availability.");
}

function catalogue() {
  for (const section of document.querySelectorAll("[data-public-catalog]")) {
    if (rendered.has(section)) continue;
    rendered.add(section);
    if (!catalogConfigured) continue;
    const kind = section.dataset.publicCatalog;
    if (kind !== "services" && kind !== "parts") continue;
    section.hidden = false;
    if (!lists.has(kind)) lists.set(kind, kind === "services" ? listServices() : listParts());
    const status = section.querySelector("[data-catalog-status]");
    status.textContent = "Loading the catalog…";
    lists.get(kind).then(rows => renderRows(section, rows, kind)).catch(() => {
      status.textContent = "The catalog is temporarily unavailable. Contact the team for help.";
    });
  }
}

function digits(value) {
  const number = clean(value).replace(/[\s()+-]/g, "");
  return /^\d{10,15}$/.test(number) ? (number.length === 10 ? "91" + number : number) : "";
}

function mapsUrl(value) {
  try {
    const url = new URL(value);
    const isGoogleMap = url.hostname === "maps.app.goo.gl" || url.hostname === "maps.google.com"
      || ((url.hostname === "www.google.com" || url.hostname === "google.com") && /^\/maps(?:\/|$)/.test(url.pathname));
    return url.protocol === "https:" && isGoogleMap && !url.username && !url.password ? url.href : "";
  } catch {
    return "";
  }
}

let publicSettings;
function contactDetails() {
  if (!publicSettings) return;
  const phone = digits(publicSettings.shop_phone);
  const whatsapp = digits(publicSettings.shop_whatsapp);
  const email = clean(publicSettings.shop_email);
  const validEmail = /^[a-z0-9.!+_-]+@[a-z0-9.-]+\.[a-z]{2,}$/i.test(email);
  const map = mapsUrl(publicSettings.shop_map_url);

  for (const link of document.querySelectorAll('a[href^="tel:"], a[href^="mailto:"], a[href^="https://wa.me/"], a[href^="https://maps.app.goo.gl/"]')) {
    if (updatedLinks.has(link)) continue;
    const href = link.getAttribute("href");
    let updated = false;
    if (href.startsWith("tel:") && digits(href.slice(4)) === originalPhone && phone) {
      link.href = "tel:+" + phone;
      if (link.childElementCount === 0 && digits(link.textContent) === originalPhone) link.textContent = "+" + phone;
      const label = link.getAttribute("aria-label");
      if (label && digits(label.replace(/^Call\s+/i, "")) === originalPhone) link.setAttribute("aria-label", "Call +" + phone);
      updated = true;
    } else if (href === "mailto:" + originalEmail && validEmail) {
      link.href = "mailto:" + email;
      if (link.childElementCount === 0 && link.textContent.trim() === originalEmail) link.textContent = email;
      updated = true;
    } else if (href.startsWith("https://wa.me/") && whatsapp) {
      const url = new URL(href);
      if (url.pathname === "/" + originalPhone) { url.pathname = "/" + whatsapp; link.href = url.href; updated = true; }
    } else if (href === originalMap && map) {
      link.href = map;
      updated = true;
    }
    if (updated) updatedLinks.add(link);
  }

  const address = clean(publicSettings.shop_address);
  for (const node of document.querySelectorAll("[data-shop-address]")) {
    if (address && !updatedLinks.has(node)) {
      updatedLinks.add(node);
      node.textContent = address;
      node.hidden = false;
    }
  }
}

function refresh() {
  catalogue();
  contactDetails();
}

if (catalogConfigured) {
  refresh();
  let queued = false;
  new MutationObserver(() => {
    if (queued) return;
    queued = true;
    requestAnimationFrame(() => { queued = false; refresh(); });
  }).observe(document.body, { childList: true, subtree: true });
  readPublicSettings().then(settings => {
    publicSettings = settings;
    contactDetails();
  }).catch(() => { /* Site-provided contact links remain usable. */ });
}

