import React from "react";

interface PublicExtraSectionsProps {
  path: string;
  onNavigate: (targetPath: string, e?: React.MouseEvent) => void;
}

const BIKE_BRAND_TILES = [
  { href: "/bike-service/hero", logo: "/assets/brand/hero.svg", name: "Hero", sub: "12 models" },
  { href: "/bike-service/honda", logo: "/assets/brand/honda.png", name: "Honda", sub: "12 models" },
  { href: "/bike-service/tvs", logo: "/assets/brand/tvs.svg", name: "TVS", sub: "13 models" },
  { href: "/bike-service/bajaj", logo: "/assets/brand/bajaj.png", name: "Bajaj", sub: "11 models" },
  { href: "/bike-service/royal-enfield", logo: "/assets/brand/royalenfield.png", name: "Royal Enfield", sub: "12 models" },
  { href: "/bike-service/yamaha", logo: "/assets/brand/yamaha.png", name: "Yamaha", sub: "9 models" },
  { href: "/bike-service/suzuki", logo: "/assets/brand/maruti.png", name: "Suzuki", sub: "9 models" },
  { href: "/bike-service/ktm", logo: "/assets/brand/ktm.png", name: "KTM", sub: "9 models" },
  { href: "/bike-service/kawasaki", logo: "/assets/brand/kawasaki.svg", name: "Kawasaki", sub: "10 models" },
  { href: "/bike-service/jawa", logo: "/assets/brand/jawa.svg", name: "Jawa & Yezdi", sub: "7 models" },
] as const;

const CAR_BRAND_TILES = [
  { href: "/car-service/maruti-suzuki", logo: "/assets/brand/maruti.png", name: "Maruti Suzuki", sub: "15 models" },
  { href: "/car-service/hyundai", logo: "/assets/brand/hyundai.png", name: "Hyundai", sub: "9 models" },
  { href: "/car-service/tata", logo: "/assets/brand/tata.png", name: "Tata", sub: "11 models" },
  { href: "/car-service/mahindra", logo: "/assets/brand/mahindra.png", name: "Mahindra", sub: "9 models" },
  { href: "/car-service/toyota", logo: "/assets/brand/toyota.png", name: "Toyota", sub: "9 models" },
  { href: "/car-service/honda", logo: "/assets/brand/honda.png", name: "Honda", sub: "7 models" },
  { href: "/car-service/kia", logo: "/assets/brand/kia.png", name: "Kia", sub: "7 models" },
  { href: "/car-service/volkswagen", logo: "/assets/brand/volkswagen.svg", name: "Volkswagen", sub: "6 models" },
  { href: "/car-service/skoda", logo: "/assets/brand/skoda.svg", name: "Skoda", sub: "7 models" },
  { href: "/car-service/renault", logo: "/assets/brand/renault.svg", name: "Renault", sub: "4 models" },
  { href: "/car-service/nissan", logo: "/assets/brand/nissan.svg", name: "Nissan", sub: "5 models" },
  { href: "/car-service/bmw", logo: "/assets/brand/bmw.png", name: "BMW", sub: "9 models" },
  { href: "/car-service/mercedes-benz", logo: "/assets/brand/mercedes.png", name: "Mercedes-Benz", sub: "9 models" },
  { href: "/car-service/audi", logo: "/assets/brand/audi.svg", name: "Audi", sub: "8 models" },
  { href: "/car-service/mg", logo: "/assets/brand/mg.svg", name: "MG", sub: "7 models" },
  { href: "/car-service/ford", logo: "/assets/brand/ford.png", name: "Ford", sub: "5 models" },
] as const;

const EV_BRAND_PILLS = [
  { href: "/ev-service/ather", label: "Ather" },
  { href: "/ev-service/ola-electric", label: "Ola Electric" },
  { href: "/ev-service/tvs-iqube", label: "TVS iQube" },
  { href: "/ev-service/bajaj-chetak", label: "Bajaj Chetak" },
  { href: "/ev-service/hero-vida", label: "Hero Vida" },
  { href: "/ev-service/hero-electric", label: "Hero Electric" },
] as const;

const ArrowIcon = ({ size = 16 }: { size?: number }) => (
  <svg
    viewBox="0 0 24 24"
    width={size}
    height={size}
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
  >
    <path d="M5 12h14M12 5l7 7-7 7" />
  </svg>
);

const SPA_PATH_SET = new Set([
  "/services",
  "/electric-bike-service",
  "/emergency-roadside",
  "/how-it-works",
  "/book-now",
  "/reviews",
  "/faq",
  "/service-areas",
  "/contact",
]);

export function PublicExtraSections({ path, onNavigate }: PublicExtraSectionsProps) {
  const handleContainerClick = (ev: React.MouseEvent<HTMLDivElement>) => {
    const target = ev.target as HTMLElement | null;
    const anchor = target?.closest?.("a");
    if (!anchor || anchor.target) return;
    const href = anchor.getAttribute("href") || "";
    if (SPA_PATH_SET.has(href)) {
      ev.preventDefault();
      onNavigate(href);
    }
  };

  if (path === "/services") {
    return (
      <div className="mrx-x mrx-wide" onClick={handleContainerClick}>
        <section className="mrx-sec" id="services-catalog" data-public-catalog="services" hidden>
          <div className="mrx-wrap">
            <h2 className="mrx-h2">Service prices</h2>
            <p role="status" data-catalog-status />
            <ul className="mrx-catalog-grid" data-catalog-results aria-label="Service prices" />
          </div>
        </section>
        <section className="mrx-sec">
          <div className="mrx-wrap">
            <div className="mrx-sec-head mrx-row-head">
              <h2 className="mrx-h2">Brands we service</h2>
              <a className="mrx-more" href="/brands/">
                All 32 brands <ArrowIcon />
              </a>
            </div>
            <div className="mrx-tabs-lite">Bikes</div>
            <div className="mrx-lgrid mrx-lgrid-sm">
              {BIKE_BRAND_TILES.map((b) => (
                <a key={b.href} className="mrx-lt" href={b.href}>
                  <span className="mrx-logo-tile">
                    <img src={b.logo} alt={`${b.name} logo`} loading="lazy" />
                  </span>
                  <span className="mrx-lt-name">{b.name}</span>
                  <span className="mrx-lt-sub">{b.sub}</span>
                </a>
              ))}
            </div>
            <div className="mrx-tabs-lite">Cars</div>
            <div className="mrx-lgrid mrx-lgrid-sm">
              {CAR_BRAND_TILES.map((b) => (
                <a key={b.href} className="mrx-lt" href={b.href}>
                  <span className="mrx-logo-tile">
                    <img src={b.logo} alt={`${b.name} logo`} loading="lazy" />
                  </span>
                  <span className="mrx-lt-name">{b.name}</span>
                  <span className="mrx-lt-sub">{b.sub}</span>
                </a>
              ))}
            </div>
          </div>
        </section>
      </div>
    );
  }

  if (path === "/electric-bike-service") {
    return (
      <div className="mrx-x" onClick={handleContainerClick}>
        <section className="mrx-sec">
          <div className="mrx-wrap">
            <div className="mrx-linkrow">
              <span>Brand service pages:</span>
              {EV_BRAND_PILLS.map((pill) => (
                <a key={pill.href} className="mrx-pill" href={pill.href}>
                  {pill.label} <ArrowIcon />
                </a>
              ))}
            </div>
          </div>
        </section>
        <section className="mrx-sec">
          <div className="mrx-wrap">
            <h2 className="mrx-h2">Battery care in 4 habits</h2>
            <div style={{ marginTop: "16px" }}>
              <div className="mrx-grid mrx-g4">
                <div className="mrx-icard">
                  <span className="mrx-svc-ic">
                    <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                      <rect x="3" y="7" width="16" height="11" rx="2" />
                      <path d="M19 11h2v3h-2M7 12.5h4M9 10.5v4" />
                    </svg>
                  </span>
                  <h3>Don&apos;t run to 0%</h3>
                  <p>Plug in before it runs very low.</p>
                </div>
                <div className="mrx-icard">
                  <span className="mrx-svc-ic">
                    <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                      <circle cx="12" cy="12" r="4" />
                      <path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" />
                    </svg>
                  </span>
                  <h3>Charge in shade</h3>
                  <p>Heat ages the battery fastest.</p>
                </div>
                <div className="mrx-icard">
                  <span className="mrx-svc-ic">
                    <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                      <path d="M9 2v6M15 2v6M6 8h12v4a6 6 0 0 1-12 0zM12 18v4" />
                    </svg>
                  </span>
                  <h3>Use your own charger</h3>
                  <p>Check the cable and socket often.</p>
                </div>
                <div className="mrx-icard">
                  <span className="mrx-svc-ic">
                    <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                      <circle cx="12" cy="12" r="9" />
                      <circle cx="12" cy="12" r="4" />
                      <path d="M12 3v5M12 16v5M3 12h5M16 12h5" />
                    </svg>
                  </span>
                  <h3>Keep tyres inflated</h3>
                  <p>Low pressure cuts range.</p>
                </div>
              </div>
            </div>
            <p className="mrx-note" style={{ marginTop: "16px" }}>
              Battery or motor under warranty? Check with the brand&apos;s authorised service before third-party repair on those parts.
            </p>
          </div>
        </section>
      </div>
    );
  }

  if (path === "/emergency-roadside") {
    return (
      <div className="mrx-x mrx-wide" onClick={handleContainerClick}>
        <section className="mrx-sec">
          <div className="mrx-wrap">
            <h2 className="mrx-h2">While you wait</h2>
            <div style={{ marginTop: "16px" }}>
              <div className="mrx-grid mrx-g4">
                <div className="mrx-icard">
                  <span className="mrx-svc-ic">
                    <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                      <path d="M12 3 4 6v6c0 5 3.5 8 8 9 4.5-1 8-4 8-9V6z" />
                    </svg>
                  </span>
                  <h3>Move to safety</h3>
                  <p>Pull to the edge, hazards on.</p>
                </div>
                <div className="mrx-icard">
                  <span className="mrx-svc-ic">
                    <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                      <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z" />
                      <circle cx="12" cy="10" r="3" />
                    </svg>
                  </span>
                  <h3>Share live location</h3>
                  <p>Send your WhatsApp pin.</p>
                </div>
                <div className="mrx-icard">
                  <span className="mrx-svc-ic">
                    <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                      <path d="M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12z" />
                      <circle cx="12" cy="12" r="3" />
                    </svg>
                  </span>
                  <h3>Stay off the road</h3>
                  <p>Wait behind a barrier or footpath.</p>
                </div>
                <div className="mrx-icard">
                  <span className="mrx-svc-ic">
                    <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                      <rect x="5" y="4" width="14" height="17" rx="2" />
                      <path d="M9 4V2h6v2M9 10h6M9 14h6" />
                    </svg>
                  </span>
                  <h3>Note the symptoms</h3>
                  <p>Lights, noises or smells help.</p>
                </div>
              </div>
            </div>
          </div>
        </section>
      </div>
    );
  }

  if (path === "/how-it-works") {
    return (
      <div className="mrx-x" onClick={handleContainerClick}>
        <section className="mrx-sec">
          <div className="mrx-wrap">
            <h2 className="mrx-h2">3 ways to book</h2>
            <div className="mrx-grid mrx-g3" style={{ marginTop: "16px" }}>
              <a className="mrx-icard mrx-icard-link" href="tel:+919886919869">
                <span className="mrx-svc-ic">
                  <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1.9.4 1.9.7 2.8a2 2 0 0 1-.5 2.1L8.1 9.9a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.9.6 2.8.7a2 2 0 0 1 1.7 2z" />
                  </svg>
                </span>
                <h3>Call 24/7</h3>
                <p>+91 98869 19869. Fastest for breakdowns.</p>
              </a>
              <a
                className="mrx-icard mrx-icard-link"
                href="https://wa.me/919886919869?text=Hi%20Mr%20Red%20OSB%2C%20I%20need%20doorstep%20vehicle%20assistance%20in%20Bangalore."
                target="_blank"
                rel="noopener noreferrer"
              >
                <span className="mrx-svc-ic">
                  <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M7.9 20A9 9 0 1 0 4 16.1L2 22Z" />
                  </svg>
                </span>
                <h3>WhatsApp</h3>
                <p>Share your location pin and the problem.</p>
              </a>
              <a className="mrx-icard mrx-icard-link" href="/portal/dashboard/book">
                <span className="mrx-svc-ic">
                  <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <rect x="3" y="5" width="18" height="16" rx="2" />
                    <path d="M3 10h18M8 3v4M16 3v4" />
                  </svg>
                </span>
                <h3>Book online</h3>
                <p>Pick a time for a doorstep service.</p>
              </a>
            </div>
          </div>
        </section>
      </div>
    );
  }

  if (path === "/book-now") {
    return (
      <div className="mrx-x" onClick={handleContainerClick}>
        <section className="mrx-sec">
          <div className="mrx-wrap">
            <h2 className="mrx-h2">Keep these ready</h2>
            <div style={{ marginTop: "16px" }}>
              <div className="mrx-grid mrx-g4">
                <div className="mrx-icard">
                  <span className="mrx-svc-ic">
                    <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                      <circle cx="8" cy="15" r="4" />
                      <path d="M11 12l9-9M17 6l3 3" />
                    </svg>
                  </span>
                  <h3>Keys</h3>
                  <p>Plus any lock key.</p>
                </div>
                <div className="mrx-icard">
                  <span className="mrx-svc-ic">
                    <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                      <path d="M3 21V8l9-5 9 5v13M9 21v-7h6v7" />
                    </svg>
                  </span>
                  <h3>Parking access</h3>
                  <p>Tell security we&apos;re coming.</p>
                </div>
                <div className="mrx-icard">
                  <span className="mrx-svc-ic">
                    <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                      <rect x="5" y="4" width="14" height="17" rx="2" />
                      <path d="M9 4V2h6v2M9 10h6M9 14h6" />
                    </svg>
                  </span>
                  <h3>Model &amp; year</h3>
                  <p>So we carry the right parts.</p>
                </div>
                <div className="mrx-icard">
                  <span className="mrx-svc-ic">
                    <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                      <rect x="3" y="5" width="18" height="16" rx="2" />
                      <path d="M3 10h18M8 3v4M16 3v4" />
                    </svg>
                  </span>
                  <h3>Last service</h3>
                  <p>Date or km reading, if known.</p>
                </div>
              </div>
            </div>
          </div>
        </section>
      </div>
    );
  }

  if (path === "/reviews") {
    return (
      <div className="mrx-x" onClick={handleContainerClick}>
        <section className="mrx-sec">
          <div className="mrx-wrap">
            <div className="mrx-cta">
              <div>
                <h2 className="mrx-h2">Had a good experience?</h2>
                <p>A short Google review helps other riders and drivers find us.</p>
              </div>
              <div className="mrx-actions">
                <a className="mrx-btn mrx-btn-red" href="https://maps.app.goo.gl/QJCsnfeVUYQs7RYR9" target="_blank" rel="noopener noreferrer">
                  Review us on Google
                </a>
                <a className="mrx-btn mrx-btn-ghost" href="/portal/dashboard/book">
                  Book a service
                </a>
              </div>
            </div>
          </div>
        </section>
      </div>
    );
  }

  if (path === "/faq") {
    return (
      <div className="mrx-x" onClick={handleContainerClick}>
        <section className="mrx-sec">
          <div className="mrx-wrap">
            <div className="mrx-cta">
              <div>
                <h2 className="mrx-h2">Question about your brand?</h2>
                <p>Each brand page has its own models, common fixes and FAQs.</p>
              </div>
              <div className="mrx-actions">
                <a className="mrx-btn mrx-btn-ghost" href="/bike-service/">Bike brands</a>
                <a className="mrx-btn mrx-btn-ghost" href="/car-service/">Car brands</a>
                <a className="mrx-btn mrx-btn-ghost" href="/ev-service/">EV brands</a>
                <a className="mrx-btn mrx-btn-red" href="tel:+919886919869">
                  <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6A19.79 19.79 0 0 1 2.12 4.18 2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.13.96.36 1.9.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.91.34 1.85.57 2.81.7A2 2 0 0 1 22 16.92z" />
                  </svg>{" "}
                  Call us
                </a>
              </div>
            </div>
          </div>
        </section>
      </div>
    );
  }

  if (path === "/service-areas") {
    return (
      <div className="mrx-x" onClick={handleContainerClick}>
        <section className="mrx-sec">
          <div className="mrx-wrap">
            <h2 className="mrx-h2">How quickly we reach you</h2>
            <div style={{ marginTop: "16px" }}>
              <div className="mrx-grid mrx-g3">
                <div className="mrx-icard">
                  <span className="mrx-svc-ic">
                    <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                      <circle cx="12" cy="12" r="9" />
                      <path d="M12 7v5l3 2" />
                    </svg>
                  </span>
                  <h3>~30 minutes</h3>
                  <p>HSR Layout, Sarjapur Road, Bommanahalli, Koramangala, BTM Layout.</p>
                </div>
                <div className="mrx-icard">
                  <span className="mrx-svc-ic">
                    <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                      <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z" />
                      <circle cx="12" cy="10" r="3" />
                    </svg>
                  </span>
                  <h3>Farther areas</h3>
                  <p>Electronic City, Marathahalli, Whitefield, JP Nagar, Jayanagar. Time confirmed when you book.</p>
                </div>
                <div className="mrx-icard">
                  <span className="mrx-svc-ic">
                    <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                      <rect x="3" y="5" width="18" height="16" rx="2" />
                      <path d="M3 10h18M8 3v4M16 3v4" />
                    </svg>
                  </span>
                  <h3>Scheduled visits</h3>
                  <p>Pick a time at home or the office.</p>
                </div>
              </div>
            </div>
          </div>
        </section>
      </div>
    );
  }

  if (path === "/contact") {
    return (
      <div className="mrx-x" onClick={handleContainerClick}>
        <section className="mrx-sec">
          <div className="mrx-wrap">
            <div className="mrx-two">
              <div>
                <h2 className="mrx-h2">Before you reach out</h2>
                <div style={{ marginTop: "14px" }}>
                  <div className="mrx-faq">
                    <details>
                      <summary>What are your working hours?</summary>
                      <p>Open 24 hours, 7 days a week. The emergency line is always on; doorstep visits can be booked for any time.</p>
                    </details>
                    <details>
                      <summary>How fast can a mechanic reach me?</summary>
                      <p>About 30 minutes on average within 5–10 km of HSR Layout. We confirm the time for farther areas when you book.</p>
                    </details>
                    <details>
                      <summary>Is the inspection really free?</summary>
                      <p>Yes. You get the estimate on WhatsApp before any paid work starts.</p>
                    </details>
                    <details>
                      <summary>Can I visit your shop instead?</summary>
                      <p>Yes. Use the Google Maps link on this page, and call ahead so a mechanic is free when you arrive.</p>
                    </details>
                  </div>
                </div>
              </div>
              <div>
                <div className="mrx-form">
                  <h2 className="mrx-h2">Contact our team</h2>
                  <p data-shop-address hidden />
                  <p>For vehicle service, submit an online booking request. For fleet and general questions, choose a contact option.</p>
                  <p>
                    <a className="mrx-btn mrx-btn-red" href="/portal/dashboard/book">
                      Request service online
                    </a>
                  </p>
                  <p data-contact-offline>Choose a contact option to send a general enquiry.</p>
                  <form id="general-enquiry" className="mrx-form" hidden>
                    <h2 className="mrx-h2">Send a general enquiry</h2>
                    <div className="mrx-field">
                      <label htmlFor="enquiry-name">Name</label>
                      <input id="enquiry-name" name="name" required maxLength={120} autoComplete="name" />
                    </div>
                    <div className="mrx-field">
                      <label htmlFor="enquiry-email">Email address</label>
                      <input id="enquiry-email" name="email" type="email" required maxLength={254} autoComplete="email" />
                    </div>
                    <div className="mrx-field">
                      <label htmlFor="enquiry-topic">Topic</label>
                      <select id="enquiry-topic" name="topic">
                        <option>General question</option>
                        <option>Fleet or business service</option>
                        <option>Feedback</option>
                      </select>
                    </div>
                    <div className="mrx-field">
                      <label htmlFor="enquiry-message">Message</label>
                      <textarea id="enquiry-message" name="message" required maxLength={1500} />
                    </div>
                    <button className="mrx-btn mrx-btn-red" type="submit">
                      Send enquiry
                    </button>
                    <p role="status" aria-live="polite" />
                  </form>
                  <p>
                    <a href="https://wa.me/919886919869" target="_blank" rel="noopener noreferrer">
                      Chat on WhatsApp
                    </a>{" "}
                    ·{" "}
                    <a href="mailto:mrredosbservice@gmail.com">
                      Email Mr Red
                    </a>
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>
      </div>
    );
  }

  return null;
}
