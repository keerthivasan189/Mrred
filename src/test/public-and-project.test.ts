import { afterEach, beforeAll, describe, expect, it, vi } from "vitest";
import fs from "node:fs";
import path from "node:path";
import React, { act } from "react";
import { createRoot, type Root } from "react-dom/client";
import { MemoryRouter } from "react-router-dom";
import { projectUrl, publicKey } from "@/lib/project";
import { SITE_MANIFEST } from "@/public-site/config/siteManifest";
import { PublicExtraSections } from "@/public-site/components/PublicExtraSections";
import { VehicleDiagram } from "@/public-site/components/VehicleDiagram";
import PublicApp from "@/public-site/PublicApp";
import InvoicesSection from "@/components/dashboard/InvoicesSection";
import RemindersSection from "@/components/dashboard/RemindersSection";

vi.mock("@/hooks/useAuth", () => ({
  useAuth: () => ({
    user: null,
    profile: null,
    roles: [],
    loading: false,
    signOut: vi.fn(),
  }),
}));

const repoRoot = path.resolve(__dirname, "../..");
const distRoot = path.join(repoRoot, "dist");

function collectHtmlFiles(dir: string): string[] {
  const results: string[] = [];
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      results.push(...collectHtmlFiles(full));
    } else if (entry.isFile() && entry.name.endsWith(".html")) {
      results.push(path.relative(dir, full));
    }
  }
  return results;
}

describe("project configuration and public site integrity", () => {
  let container: HTMLDivElement | null = null;
  let root: Root | null = null;

  beforeAll(() => {
    window.scrollTo = vi.fn();
    if (!("IntersectionObserver" in window)) {
      (window as unknown as Record<string, unknown>).IntersectionObserver = class {
        observe() {}
        unobserve() {}
        disconnect() {}
      };
    }
    const DialogProto = (window.HTMLDialogElement?.prototype || HTMLElement.prototype) as HTMLDialogElement & {
      showModal?: () => void;
      close?: () => void;
    };
    if (!DialogProto.showModal) {
      DialogProto.showModal = function showModal(this: HTMLElement) {
        this.setAttribute("open", "");
      };
    }
    if (!DialogProto.close) {
      DialogProto.close = function close(this: HTMLElement) {
        this.removeAttribute("open");
        this.dispatchEvent(new Event("close"));
      };
    }
    const mrxSiteSrc = fs.readFileSync(path.join(repoRoot, "public", "assets", "mrx-site.js"), "utf8");
    new Function(mrxSiteSrc)();
  });

  afterEach(async () => {
    document.querySelectorAll(".mrx-account-dialog").forEach((d) => d.remove());
    if (root) {
      await act(async () => {
        root?.unmount();
      });
      root = null;
    }
    container?.remove();
    container = null;
    window.history.replaceState({}, "", "/");
  });

  const expectBookingPopup = (trigger: () => void, expectedParts: string[] = []) => {
    document.querySelectorAll(".mrx-account-dialog").forEach((d) => d.remove());
    trigger();
    const dialog = document.querySelector(".mrx-account-dialog");
    expect(dialog).not.toBeNull();
    const frame = dialog?.querySelector<HTMLIFrameElement>("#mrx-account-frame");
    expect(frame?.src).toContain("/portal/login");
    expect(frame?.src).toContain("continue=booking");
    for (const part of expectedParts) {
      expect(frame?.src).toContain(part);
    }
    const closeBtn = dialog?.querySelector<HTMLButtonElement>(".mrx-account-close");
    expect(closeBtn?.textContent).toBe("×");
    closeBtn?.click();
    expect(document.querySelector(".mrx-account-dialog")).toBeNull();
  };

  const renderNode = async (node: React.ReactElement, pathname = "/") => {
    window.history.replaceState({}, "", pathname);
    container = document.createElement("div");
    document.body.appendChild(container);
    root = createRoot(container);
    await act(async () => {
      root!.render(node);
    });
    return container;
  };

  it("defaults projectUrl to the Mr Red OSB Supabase URL without embedding keys", () => {
    expect(projectUrl).toBe("https://henktnabwxjunrnyoawu.supabase.co");
    expect(publicKey).toBe("");
  });

  it("exposes all 10 public SPA routes with https://www.mrredosbservice.com canonicals", () => {
    expect(SITE_MANIFEST.canonicalBase).toBe("https://www.mrredosbservice.com");
    expect(SITE_MANIFEST.routes).toHaveLength(10);
    expect(SITE_MANIFEST.seoKeywords.primary.length).toBeGreaterThan(0);
    expect(SITE_MANIFEST.seoKeywords.secondary.length).toBeGreaterThan(0);
    expect(SITE_MANIFEST.seoKeywords.lsi.length).toBeGreaterThan(0);
    for (const route of SITE_MANIFEST.routes) {
      expect(route.canonical.startsWith("https://www.mrredosbservice.com")).toBe(true);
      expect(route.keywords.length).toBeGreaterThan(10);
    }
  });

  it("exports interactive public components", () => {
    expect(typeof VehicleDiagram).toBe("function");
    expect(typeof PublicExtraSections).toBe("function");
  });

  it("mounts PublicApp on '/' with Brands nav, Sign in, and portal booking link", async () => {
    const el = await renderNode(React.createElement(PublicApp), "/");
    expect(el.textContent).toContain("Brands");
    const signInLinks = Array.from(el.querySelectorAll('a[href="/portal/login"]'));
    expect(signInLinks.length).toBeGreaterThan(0);
    const bookingLink = el.querySelector('#book-now a[href="/portal/dashboard/book"], a[href="/portal/dashboard/book"]');
    expect(bookingLink).not.toBeNull();
  });

  it("mounts '/services' with interactive Bike/Car diagram toggle and catalog container", async () => {
    const el = await renderNode(React.createElement(PublicApp), "/services");
    const diagramWrap = el.querySelector(".mrx-dia-wrap");
    expect(diagramWrap).not.toBeNull();
    const carBtn = Array.from(el.querySelectorAll(".mrx-dia-switch button")).find(
      (b) => b.textContent?.trim() === "Car"
    ) as HTMLButtonElement | undefined;
    expect(carBtn).toBeDefined();
    expect(carBtn?.getAttribute("aria-pressed")).toBe("false");
    await act(async () => {
      carBtn!.click();
    });
    expect(carBtn?.getAttribute("aria-pressed")).toBe("true");
    expect(el.querySelector('[data-public-catalog="services"]')).not.toBeNull();
  });

  it("mounts '/electric-bike-service', '/faq', '/reviews', '/book-now', and '/contact' cleanly", async () => {
    const evEl = await renderNode(React.createElement(PublicApp), "/electric-bike-service");
    expect(evEl.querySelector(".mrx-dia")).not.toBeNull();
    await act(async () => { root?.unmount(); root = null; });
    evEl.remove();

    const faqEl = await renderNode(React.createElement(PublicApp), "/faq");
    expect(faqEl.querySelector('[data-svg-stage="battery-thermal-bench"]')).toBeNull();
    await act(async () => { root?.unmount(); root = null; });
    faqEl.remove();

    const revEl = await renderNode(React.createElement(PublicApp), "/reviews");
    expect(revEl.querySelector("#ribbon-story-panel")).not.toBeNull();
    expect(revEl.querySelectorAll('button[data-controls="ribbon-story-panel"]').length).toBe(0);
    await act(async () => { root?.unmount(); root = null; });
    revEl.remove();

    const bookEl = await renderNode(React.createElement(PublicApp), "/book-now");
    const bookPhone = bookEl.querySelector<HTMLInputElement>("#book-page-phone");
    expect(bookPhone?.placeholder).toBe("10-digit mobile number");
    await act(async () => { root?.unmount(); root = null; });
    bookEl.remove();

    const contactEl = await renderNode(React.createElement(PublicApp), "/contact");
    const contactPhone = contactEl.querySelector<HTMLInputElement>("#booking-phone");
    expect(contactPhone?.placeholder).toBe("10-digit mobile number");
    expect(contactEl.querySelector("#general-enquiry")).not.toBeNull();
  });

  it("renders InvoicesSection and RemindersSection empty states safely when unauthenticated", async () => {
    const invEl = await renderNode(
      React.createElement(MemoryRouter, null, React.createElement(InvoicesSection)),
      "/"
    );
    expect(invEl.textContent).toContain("No invoices available yet");
    await act(async () => { root?.unmount(); root = null; });
    invEl.remove();

    const remEl = await renderNode(
      React.createElement(MemoryRouter, null, React.createElement(RemindersSection)),
      "/"
    );
    expect(remEl.textContent).toContain("No scheduled service reminders yet");
    expect(remEl.querySelector('a[href="/dashboard/book"]')).not.toBeNull();
  });

  it("verifies built dist/ contains all 51 HTML pages, proper CSS order, and fixed static files", () => {
    const htmlFiles = collectHtmlFiles(distRoot);
    expect(htmlFiles).toHaveLength(51);

    for (const file of ["index.html", "services.html"]) {
      const html = fs.readFileSync(path.join(distRoot, file), "utf8");
      const mainCssIdx = html.indexOf("main-");
      const mrxCssIdx = html.indexOf("/assets/mrx.css");
      expect(mainCssIdx).toBeGreaterThan(-1);
      expect(mrxCssIdx).toBeGreaterThan(mainCssIdx);
    }

    const mrxSite = fs.readFileSync(path.join(distRoot, "assets", "mrx-site.js"), "utf8");
    expect(mrxSite).toContain('close.textContent = "×"');

    for (const staticName of ["products.html", "404.html"]) {
      const staticHtml = fs.readFileSync(path.join(distRoot, staticName), "utf8");
      expect(staticHtml).toContain("mrx-btn mrx-btn-red");
      expect(staticHtml).not.toContain('href="/brands/" aria-current="page"');
    }

    const reqHtml = fs.readFileSync(path.join(distRoot, "request-service.html"), "utf8");
    expect(reqHtml).toContain('href="/portal/login">Sign in</a>');

    const aboutHtml = fs.readFileSync(path.join(distRoot, "about.html"), "utf8");
    expect(aboutHtml).toContain("See service areas</a> · <a href=");
    expect(aboutHtml).not.toContain('<li><a href="/about" aria-current="page">About</a><a href="/contact">');
  });

  it("opens the sign-in popup in 1 click from any booking button on subpages without navigating home", async () => {
    const el = await renderNode(React.createElement(PublicApp), "/services");

    const desktopBookBtn = el.querySelector<HTMLAnchorElement>('[data-desktop-book-cta="true"]');
    expect(desktopBookBtn?.getAttribute("href")).toBe("/portal/dashboard/book");
    expectBookingPopup(() => desktopBookBtn!.click());
    expect(window.location.pathname).toBe("/services");

    const mobileDrawerBook = el.querySelector<HTMLAnchorElement>('#subpage-mobile-drawer a[href="/portal/dashboard/book"]');
    expect(mobileDrawerBook).not.toBeNull();
    expectBookingPopup(() => mobileDrawerBook!.click());
    expect(window.location.pathname).toBe("/services");

    const cardBookLink = el.querySelector<HTMLAnchorElement>('a[href^="/portal/dashboard/book?"]');
    expect(cardBookLink).not.toBeNull();
    expectBookingPopup(() => cardBookLink!.click(), ["model="]);
    expect(window.location.pathname).toBe("/services");
  });

  it("opens the sign-in popup in 1 click from Homepage header, drawer, hero buttons, and #book-now", async () => {
    const el = await renderNode(React.createElement(PublicApp), "/");

    const headerBook = el.querySelector<HTMLAnchorElement>('[data-desktop-book-cta="true"]');
    expect(headerBook?.getAttribute("href")).toBe("/portal/dashboard/book");
    expectBookingPopup(() => headerBook!.click());

    const drawerBook = document.querySelector<HTMLAnchorElement>('#mr-red-mobile-drawer a[href="/portal/dashboard/book"]');
    expect(drawerBook).not.toBeNull();
    expectBookingPopup(() => drawerBook!.click());

    const heroButtons = Array.from(el.querySelectorAll("button"));
    const emergencyBtn = heroButtons.find((b) => /book\s*emergency/i.test(b.textContent || ""));
    const bookNowBtn = heroButtons.find((b) => /book\s*now/i.test(b.textContent || ""));
    const getHelpBtn = heroButtons.find((b) => /get\s*help\s*now/i.test(b.textContent || ""));
    expect(emergencyBtn).toBeDefined();
    expect(bookNowBtn).toBeDefined();
    expect(getHelpBtn).toBeDefined();
    expectBookingPopup(() => emergencyBtn!.click(), ["service=Emergency+Roadside+Service"]);
    expectBookingPopup(() => bookNowBtn!.click());
    expectBookingPopup(() => getHelpBtn!.click(), ["service=Emergency+Roadside+Service"]);

    const bottomBookLink = el.querySelector<HTMLAnchorElement>('a[href="/portal/dashboard/book"]');
    expect(bottomBookLink).not.toBeNull();
    expectBookingPopup(() => bottomBookLink!.click());

    const openSpy = vi.spyOn(window, "open").mockImplementation(() => ({} as Window));
    try {
      const shareLocationBtn = el.querySelector<HTMLButtonElement>('button[aria-label="Share location"]');
      expect(shareLocationBtn).not.toBeNull();
      shareLocationBtn!.click();
      expect(openSpy).toHaveBeenCalledWith(
        expect.stringContaining("https://wa.me/919886919869"),
        "_blank",
        "noopener,noreferrer"
      );
    } finally {
      openSpy.mockRestore();
    }
  });

  it("opens the sign-in popup on /contact form submission and static page buttons/forms", async () => {
    const contactEl = await renderNode(React.createElement(PublicApp), "/contact");
    const submitBtn = contactEl.querySelector<HTMLButtonElement>('form button[type="submit"]');
    expect(submitBtn).not.toBeNull();
    await act(async () => {
      expectBookingPopup(() => submitBtn!.click(), ["vehicle=", "model=", "service=", "area="]);
    });
    await act(async () => {
      root?.unmount();
      root = null;
    });
    contactEl.remove();

    const staticHost = document.createElement("div");
    staticHost.innerHTML = `
      <a class="mrx-btn mrx-btn-red mrx-btn-sm" href="/book-now">Book Now</a>
      <section id="book">
        <a class="mrx-btn mrx-btn-red" href="#book">Book Hero service</a>
        <form class="mrx-form" action="/portal/dashboard/book" method="get">
          <input type="hidden" name="vehicle" value="bike">
          <select name="model"><option value="Splendor+" selected>Splendor+</option></select>
          <select name="area"><option value="HSR Layout" selected>HSR Layout</option></select>
          <button type="submit">Continue to online booking</button>
        </form>
      </section>
    `;
    document.body.appendChild(staticHost);
    try {
      expectBookingPopup(
        () => staticHost.querySelector<HTMLAnchorElement>('a[href="/book-now"]')!.click()
      );
      expectBookingPopup(
        () => staticHost.querySelector<HTMLAnchorElement>('a[href="#book"]')!.click(),
        ["vehicle=bike", "model=Splendor"]
      );
      const form = staticHost.querySelector<HTMLFormElement>("form")!;
      expectBookingPopup(
        () => form.dispatchEvent(new Event("submit", { bubbles: true, cancelable: true })),
        ["vehicle=bike", "area=HSR+Layout"]
      );
    } finally {
      staticHost.remove();
    }
  });
});
