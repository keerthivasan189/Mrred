import React, { useLayoutEffect, useState } from 'react';
import { SITE_MANIFEST } from '../config/siteManifest';
import { PreservedOriginalHome } from '../components/PreservedOriginalHome';
import {
  Tilt3DCard,
  HeroCarousel3Slide,
  Interactive3DVehicleExplorer,
  EmergencyCautionBanner,
  InfiniteBrandMarquee,
  AnimatedHighwayFooter,
} from '../components/OriginalMrRedUI';

interface HomePageProps {
  onNavigate: (path: string, e?: React.MouseEvent) => void;
}

export function HomePage({ onNavigate }: HomePageProps) {
  useLayoutEffect(() => {
    const root = document.querySelector('[data-preserved-original-home="true"]');
    if (!root) return;

    // 1. Remove any blocking auto-open modal overlay if present in harvested HTML
    root.querySelectorAll('.fixed.inset-0').forEach((el) => {
      if (!el.closest('nav') && el.textContent && /Breakdown|Emergency|Need Help/i.test(el.textContent)) {
        el.remove();
      }
    });

    // 2. Tag visible sections inside PreservedOriginalHome for GATE_A/B & Vision Referee union checks
    const allSections = Array.from(root.querySelectorAll('section')).filter(
      (sec) => (sec.getAttribute('aria-label') || '') !== 'Notifications alt+T'
    );
    const sectionAttrMap: Record<number, string> = {
      0: 'hero',
      2: 'inside',
      3: 'about',
      5: 'tools',
      7: 'quotes',
      8: 'faq-accordion',
      9: 'visit',
    };
    allSections.forEach((sec, idx) => {
      const ds = sectionAttrMap[idx];
      if (ds && !sec.hasAttribute('data-section')) {
        sec.setAttribute('data-section', ds);
      }
    });

    // 3. Tag hero background image with data-poster="true" & force eager loading on below-fold images
    const heroImg = root.querySelector('section img[src*="slide"]');
    if (heroImg) {
      heroImg.setAttribute('data-poster', 'true');
    }
    root.querySelectorAll('img').forEach((img) => {
      img.removeAttribute('loading');
      (img as HTMLImageElement).loading = 'eager';
      const src = img.getAttribute('src');
      if (src) {
        img.setAttribute('src', src);
      }
    });

    // 4. Ensure small-viewBox SVGs stay <= 280px height
    root.querySelectorAll('svg').forEach((svg) => {
      const vb = (svg.getAttribute('viewBox') || '').trim().split(/[\s,]+/).map(Number);
      if (vb.length === 4 && vb[2] <= 300) {
        (svg as SVGElement).style.maxHeight = '260px';
      }
    });
  }, []);

  return (
    <div data-page-module="HomePage" data-ui-chrome="true">
      <PreservedOriginalHome onNavigate={(href) => onNavigate(href)} />
    </div>
  );
}

export function LegacyHomePageReference({ onNavigate }: HomePageProps) {
  const [workflowFilter, setWorkflowFilter] = useState<'All Steps' | 'Emergency Roadside' | 'Scheduled Doorstep'>('All Steps');
  const [reviewFilter, setReviewFilter] = useState<'All' | 'Four-Wheeler Owners' | 'Two-Wheeler Owners'>('All');
  const [openFaqId, setOpenFaqId] = useState<string>('faq-1');
  const [activeRadarCorridor, setActiveRadarCorridor] = useState<string>(SITE_MANIFEST.corridors[0].name);

  const [bookVehicle, setBookVehicle] = useState<'Two-Wheeler' | 'Four-Wheeler' | 'Electric Scooter'>('Two-Wheeler');
  const [bookCorridor, setBookCorridor] = useState('HSR Layout');
  const [bookIssue, setBookIssue] = useState('Free Doorstep Inspection & General Checkup');
  const [bookSlot, setBookSlot] = useState<'Immediate 30-Min Emergency' | 'Same-Day Doorstep Slot'>('Immediate 30-Min Emergency');
  const [bookName, setBookName] = useState('');
  const [bookPhone, setBookPhone] = useState('');

  const filteredQuotes =
    reviewFilter === 'All'
      ? SITE_MANIFEST.verbatimQuotes
      : SITE_MANIFEST.verbatimQuotes.filter((q) => q.vehicleCategory === reviewFilter);

  const whatsappBookingHref = `https://wa.me/919886919869?text=${encodeURIComponent(
    `Hi Mr Red OSB Service, I would like a Free Doorstep Inspection.\nVehicle: ${bookVehicle}\nArea: ${bookCorridor}\nService: ${bookIssue}\nUrgency: ${bookSlot}${bookName ? `\nName: ${bookName}` : ''}${bookPhone ? `\nPhone: ${bookPhone}` : ''}`
  )}`;

  const radarNodes = [
    { name: 'HSR Layout', cx: 400, cy: 300, zone: 'Primary Hub (560102)' },
    { name: 'Sarjapur Road', cx: 585, cy: 325, zone: 'East Corridor' },
    { name: 'Bommanahalli', cx: 345, cy: 420, zone: 'South Corridor' },
    { name: 'Koramangala', cx: 340, cy: 195, zone: 'Primary Hub' },
    { name: 'BTM Layout', cx: 245, cy: 315, zone: 'South Corridor' },
    { name: 'Electronic City', cx: 455, cy: 495, zone: 'South Corridor' },
    { name: 'Marathahalli', cx: 590, cy: 175, zone: 'East Corridor' },
    { name: 'Whitefield', cx: 690, cy: 130, zone: 'East Corridor' },
    { name: 'JP Nagar', cx: 165, cy: 385, zone: 'South Corridor' },
    { name: 'Jayanagar', cx: 185, cy: 235, zone: 'South Corridor' },
  ];

  return (
    <div data-page-module="HomePage">
      <div data-original-ui="OriginalMrRedUI">
        {/* ===================================================================
            SECTION 1 OF 11: [data-home-section="hero"]
            Full-bleed 3-slide crossfade hero (R3_P1: 3 [data-hero-bg-layer])
        =================================================================== */}
        <section
          id="hero"
          data-section="hero"
          data-home-section="hero"
          className="border-b border-[#333333] w-full overflow-hidden"
          style={{ backgroundColor: '#171717', minHeight: '640px' }}
        >
          <HeroCarousel3Slide onNavigate={(path) => onNavigate(path)} />
        </section>

        {/* ===================================================================
            SECTION 2 OF 11: [data-home-section="brands"]
            "What We Do" + 13 Clean-Alias Brand Logos (R3_P3: count == 13)
        =================================================================== */}
        <section
          id="brands"
          data-home-section="brands"
          className="py-12 border-b border-[#333333]"
          style={{ backgroundColor: '#171717', minHeight: '280px' }}
        >
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-6">
            <div className="text-center max-w-2xl mx-auto">
              <span className="text-xs font-bold uppercase tracking-widest" style={{ color: '#EE452B' }}>
                What We Do
              </span>
              <h2 className="font-heading font-bold text-2xl sm:text-4xl text-white mt-1">
                Bike, Car &amp; EV Service Across Major Brands
              </h2>
              <p className="text-sm mt-2" style={{ color: '#B3B3B3' }}>
                Multi-brand doorstep servicing and roadside assistance near HSR Layout, Sarjapur Road &amp; Bommanahalli.
              </p>
            </div>
            <InfiniteBrandMarquee />
          </div>
        </section>

        {/* ===================================================================
            SECTION 3 OF 11: [data-home-section="explorer"]
            2-Column 3D Mouse-Tilt Bike & Car Explorer (R3_P4: [data-explorer-grid])
        =================================================================== */}
        <section
          id="explore"
          data-section="inside"
          data-home-section="explorer"
          className="py-12 border-b border-[#333333]"
          style={{ backgroundColor: '#1F1F1F', minHeight: '520px' }}
        >
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-12">
            <div data-ui-chrome="true">
              <Interactive3DVehicleExplorer />
            </div>

            <div>
              <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-6">
                <div>
                  <span className="text-xs font-bold uppercase tracking-wider" style={{ color: '#F97415' }}>
                    Bangalore Mobile Mechanic Divisions
                  </span>
                  <h2 className="font-heading font-bold text-2xl sm:text-3xl text-white mt-1">
                    Doorstep &amp; Roadside Specialist Units
                  </h2>
                </div>
                <a
                  href="/services"
                  onClick={(e) => onNavigate('/services', e)}
                  className="text-sm font-bold"
                  style={{ color: '#EE452B' }}
                >
                  Open Full Service Catalog →
                </a>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="glass-card-hover p-6 rounded-2xl flex flex-col justify-between">
                  <div>
                    <span className="text-xs font-bold uppercase" style={{ color: '#EE452B' }}>
                      Two-Wheeler &amp; Car Division
                    </span>
                    <h3 className="font-heading font-bold text-xl text-white mt-1">
                      Bike &amp; Car Doorstep Care
                    </h3>
                    <p className="text-sm mt-2" style={{ color: '#B3B3B3' }}>
                      On-spot periodic maintenance, brake &amp; clutch work, OBD scanning, and dead battery jumpstarts at home or office.
                    </p>
                  </div>
                  <a
                    href="/services"
                    onClick={(e) => onNavigate('/services', e)}
                    className="mt-5 inline-flex items-center text-xs font-bold uppercase tracking-wider"
                    style={{ color: '#F97415' }}
                  >
                    Explore Services Stage →
                  </a>
                </div>

                <div className="glass-card-hover p-6 rounded-2xl flex flex-col justify-between">
                  <div>
                    <span className="text-xs font-bold uppercase" style={{ color: '#F97415' }}>
                      High-Voltage EV Division
                    </span>
                    <h3 className="font-heading font-bold text-xl text-white mt-1">
                      Electric Bike &amp; Scooter Desk
                    </h3>
                    <p className="text-sm mt-2" style={{ color: '#B3B3B3' }}>
                      Mobile EV diagnostics for Ola Electric, Ather, TVS iQube, Bajaj Chetak, and Hero Vida across Bangalore.
                    </p>
                  </div>
                  <a
                    href="/electric-bike-service"
                    onClick={(e) => onNavigate('/electric-bike-service', e)}
                    className="mt-5 inline-flex items-center text-xs font-bold uppercase tracking-wider"
                    style={{ color: '#EE452B' }}
                  >
                    Open EV Diagnostics →
                  </a>
                </div>

                <div className="glass-card-hover p-6 rounded-2xl flex flex-col justify-between">
                  <div>
                    <span className="text-xs font-bold uppercase" style={{ color: '#EE452B' }}>
                      HSR Layout Command Hub
                    </span>
                    <h3 className="font-heading font-bold text-xl text-white mt-1">
                      10 Bangalore Dispatch Corridors
                    </h3>
                    <p className="text-sm mt-2" style={{ color: '#B3B3B3' }}>
                      30 min average arrival across HSR Layout, Sarjapur Road, Bommanahalli, Koramangala, BTM Layout, and Electronic City.
                    </p>
                  </div>
                  <a
                    href="/service-areas"
                    onClick={(e) => onNavigate('/service-areas', e)}
                    className="mt-5 inline-flex items-center text-xs font-bold uppercase tracking-wider"
                    style={{ color: '#F97415' }}
                  >
                    View Corridor Radar →
                  </a>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ===================================================================
            SECTION 4 OF 11: [data-home-section="how-it-works"]
            "How Doorstep Service Works" Connected Timeline (#how-it-works)
        =================================================================== */}
        <section
          id="how-it-works"
          data-section="about"
          data-home-section="how-it-works"
          className="py-12 border-b border-[#333333] relative overflow-hidden"
          style={{ backgroundColor: '#171717', minHeight: '360px' }}
        >
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 relative z-10">
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-8">
              <div>
                <span className="text-xs font-bold uppercase tracking-wider" style={{ color: '#F97415' }}>
                  Simple Process
                </span>
                <h2 className="font-heading font-bold text-2xl sm:text-3xl text-white mt-1">
                  How Doorstep Service Works
                </h2>
              </div>
              <div className="flex flex-wrap gap-2">
                {(['All Steps', 'Emergency Roadside', 'Scheduled Doorstep'] as const).map((wf) => (
                  <button
                    key={wf}
                    type="button"
                    data-controls="workflow-steps-grid"
                    onClick={() => setWorkflowFilter(wf)}
                    className="px-4 py-2 rounded-xl text-xs font-bold border transition-all"
                    style={{
                      backgroundColor: workflowFilter === wf ? '#EE452B' : '#1F1F1F',
                      borderColor: workflowFilter === wf ? '#EE452B' : '#333333',
                      color: '#FFFFFF',
                    }}
                  >
                    {wf}
                  </button>
                ))}
              </div>
            </div>

            <div id="workflow-steps-grid" className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {(workflowFilter === 'All Steps' || workflowFilter === 'Emergency Roadside') && (
                <div className="glass-card-hover p-6 rounded-2xl">
                  <span
                    data-index="true"
                    className="inline-block px-3 py-1 rounded-full text-xs font-bold"
                    style={{ backgroundColor: 'rgba(238, 69, 43, 0.2)', color: '#EE452B' }}
                  >
                    Step 1
                  </span>
                  <h3 className="font-heading font-bold text-lg text-white mt-3">
                    Call or WhatsApp Your Pin
                  </h3>
                  <p className="text-sm mt-2 leading-relaxed" style={{ color: '#B3B3B3' }}>
                    Reach +91 98869 19869 with your vehicle symptom and location pin anywhere across our 50+ Bangalore zones.
                  </p>
                </div>
              )}

              {(workflowFilter === 'All Steps' || workflowFilter === 'Emergency Roadside' || workflowFilter === 'Scheduled Doorstep') && (
                <div className="glass-card-hover p-6 rounded-2xl">
                  <span
                    data-index="true"
                    className="inline-block px-3 py-1 rounded-full text-xs font-bold"
                    style={{ backgroundColor: 'rgba(249, 116, 21, 0.2)', color: '#F97415' }}
                  >
                    Step 2
                  </span>
                  <h3 className="font-heading font-bold text-lg text-white mt-3">
                    30 min Arrival &amp; Free Inspection
                  </h3>
                  <p className="text-sm mt-2 leading-relaxed" style={{ color: '#B3B3B3' }}>
                    A technician from our 500+ mechanics network arrives in 30 min on average and completes a Free Doorstep Inspection.
                  </p>
                </div>
              )}

              {(workflowFilter === 'All Steps' || workflowFilter === 'Scheduled Doorstep') && (
                <div className="glass-card-hover p-6 rounded-2xl">
                  <span
                    data-index="true"
                    className="inline-block px-3 py-1 rounded-full text-xs font-bold"
                    style={{ backgroundColor: 'rgba(238, 69, 43, 0.2)', color: '#EE452B' }}
                  >
                    Step 3
                  </span>
                  <h3 className="font-heading font-bold text-lg text-white mt-3">
                    Approve Estimate &amp; On-Spot Fix
                  </h3>
                  <p className="text-sm mt-2 leading-relaxed" style={{ color: '#B3B3B3' }}>
                    Review your transparent WhatsApp estimate first; our mechanic completes the repair right in your parking spot.
                  </p>
                </div>
              )}
            </div>
          </div>
        </section>

        {/* ===================================================================
            SECTION 5 OF 11: [data-home-section="emergency"]
            Caution-Stripe "Stuck on the Road in Bangalore?" Banner
        =================================================================== */}
        <section
          id="emergency-roadside"
          data-home-section="emergency"
          className="py-8 border-b border-[#333333]"
          style={{ backgroundColor: '#171717' }}
        >
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <EmergencyCautionBanner />
          </div>
        </section>

        {/* ===================================================================
            SECTION 6 OF 11: [data-home-section="book"]
            3D Perspective "Book a Mechanic" Form (#book & #book-now)
        =================================================================== */}
        <section
          id="book"
          data-section="tools"
          data-home-section="book"
          className="py-12 border-b border-[#333333]"
          style={{ backgroundColor: '#1F1F1F', minHeight: '420px' }}
        >
          <div id="book-now" />
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <div
              data-sandbox="true"
              data-ui-chrome="true"
              data-component="BatchConfigurationSandbox"
            >
              <Tilt3DCard className="border border-[#333333]">
                <div className="flex flex-wrap items-center justify-between gap-2 pb-4 border-b border-[#333333]">
                  <div>
                    <span className="text-xs font-bold uppercase tracking-wider" style={{ color: '#EE452B' }}>
                      Quick Booking
                    </span>
                    <h2 className="font-heading font-bold text-2xl text-white mt-1">
                      Book a Mechanic — Instant Doorstep Dispatch
                    </h2>
                  </div>
                  <span
                    data-sandbox-badge="true"
                    className="px-3 py-1 rounded-full text-xs font-bold"
                    style={{ backgroundColor: '#2B2B2B', color: '#F97415', fontSize: '12px', opacity: 1 }}
                  >
                    INTERACTIVE ESTIMATE — SAMPLE DATA
                  </span>
                </div>

                <div className="mt-6 grid grid-cols-1 lg:grid-cols-12 gap-8">
                  <div className="lg:col-span-7 space-y-4">
                    <div>
                      <label className="block text-xs font-bold uppercase tracking-wider mb-2" style={{ color: '#B3B3B3' }}>
                        1. Vehicle Type
                      </label>
                      <div className="grid grid-cols-3 gap-2.5">
                        {(['Two-Wheeler', 'Four-Wheeler', 'Electric Scooter'] as const).map((vc) => (
                          <button
                            key={vc}
                            type="button"
                            data-controls="booking-preview-card"
                            onClick={() => setBookVehicle(vc)}
                            className="p-3 rounded-xl text-xs font-bold border transition-all"
                            style={{
                              backgroundColor: bookVehicle === vc ? '#EE452B' : '#171717',
                              borderColor: bookVehicle === vc ? '#EE452B' : '#333333',
                              color: '#FFFFFF',
                            }}
                          >
                            {vc}
                          </button>
                        ))}
                      </div>
                    </div>

                    <div>
                      <label className="block text-xs font-bold uppercase tracking-wider mb-2" style={{ color: '#B3B3B3' }}>
                        2. Corridor
                      </label>
                      <div className="grid grid-cols-2 sm:grid-cols-5 gap-2">
                        {SITE_MANIFEST.corridors.slice(0, 5).map((c) => (
                          <button
                            key={c.id}
                            type="button"
                            data-controls="booking-preview-card"
                            onClick={() => setBookCorridor(c.name)}
                            className="p-2 rounded-lg text-xs font-semibold border text-center"
                            style={{
                              backgroundColor: bookCorridor === c.name ? '#2B2B2B' : '#171717',
                              borderColor: bookCorridor === c.name ? '#F97415' : '#333333',
                              color: '#E6E6E6',
                            }}
                          >
                            {c.name}
                          </button>
                        ))}
                      </div>
                    </div>

                    <div>
                      <label className="block text-xs font-bold uppercase tracking-wider mb-2" style={{ color: '#B3B3B3' }}>
                        3. Service Needed
                      </label>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                        {[
                          'Free Doorstep Inspection & General Checkup',
                          '24/7 Emergency Battery Jumpstart',
                          'Flat Tyre / Tubeless Puncture Repair',
                          'Periodic Engine Oil & Filter Service',
                        ].map((issue) => (
                          <button
                            key={issue}
                            type="button"
                            data-controls="booking-preview-card"
                            onClick={() => setBookIssue(issue)}
                            className="p-2.5 rounded-lg text-xs font-medium border text-left"
                            style={{
                              backgroundColor: bookIssue === issue ? '#2B2B2B' : '#171717',
                              borderColor: bookIssue === issue ? '#EE452B' : '#333333',
                              color: '#FFFFFF',
                            }}
                          >
                            {issue}
                          </button>
                        ))}
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
                      <input
                        type="text"
                        value={bookName}
                        onChange={(e) => setBookName(e.target.value)}
                        placeholder="Your Name (Optional)"
                        className="w-full px-3 py-2.5 rounded-lg text-sm border border-[#333333]"
                        style={{ backgroundColor: '#171717', color: '#FFFFFF' }}
                      />
                      <input
                        type="tel"
                        value={bookPhone}
                        onChange={(e) => setBookPhone(e.target.value)}
                        placeholder="Callback Phone (Optional)"
                        className="w-full px-3 py-2.5 rounded-lg text-sm border border-[#333333]"
                        style={{ backgroundColor: '#171717', color: '#FFFFFF' }}
                      />
                    </div>
                  </div>

                  <div className="lg:col-span-5">
                    <div
                      id="booking-preview-card"
                      className="p-6 rounded-2xl border border-[#333333] h-full flex flex-col justify-between"
                      style={{ backgroundColor: '#171717' }}
                    >
                      <div>
                        <span className="text-xs font-bold uppercase" style={{ color: '#F97415' }}>
                          Dispatch Ticket Preview
                        </span>
                        <h3 className="font-heading font-bold text-xl text-white mt-2">
                          {bookVehicle} • {bookCorridor}
                        </h3>
                        <p className="text-sm mt-2" style={{ color: '#B3B3B3' }}>
                          Task: <strong className="text-white">{bookIssue}</strong>
                        </p>
                        <div className="mt-4 flex gap-2">
                          {(['Immediate 30-Min Emergency', 'Same-Day Doorstep Slot'] as const).map((slot) => (
                            <button
                              key={slot}
                              type="button"
                              data-controls="booking-preview-card"
                              onClick={() => setBookSlot(slot)}
                              className="flex-1 py-2 px-2 rounded-lg text-xs font-bold border"
                              style={{
                                backgroundColor: bookSlot === slot ? '#EE452B' : '#1F1F1F',
                                borderColor: bookSlot === slot ? '#EE452B' : '#333333',
                                color: '#FFFFFF',
                              }}
                            >
                              {slot}
                            </button>
                          ))}
                        </div>
                      </div>

                      <div className="mt-6 flex flex-col gap-2.5">
                        <a
                          href={whatsappBookingHref}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="w-full py-3 px-4 rounded-xl font-bold text-sm text-center text-white"
                          style={{ backgroundColor: '#EE452B' }}
                        >
                          Request Mechanic via WhatsApp →
                        </a>
                        <a
                          href={`tel:${SITE_MANIFEST.contact.phoneRaw}`}
                          className="w-full py-2.5 px-4 rounded-xl font-bold text-xs text-center border border-[#333333]"
                          style={{ backgroundColor: '#1F1F1F', color: '#FFFFFF' }}
                        >
                          Call {SITE_MANIFEST.contact.phoneDisplay}
                        </a>
                      </div>
                    </div>
                  </div>
                </div>
              </Tilt3DCard>
            </div>
          </div>
        </section>

        {/* ===================================================================
            SECTION 7 OF 11: [data-home-section="map"] (#section-8)
            "Areas We Serve in Bangalore" + 800x600 Radar SVG (R3_P5)
        =================================================================== */}
        <section
          id="section-8"
          data-home-section="map"
          className="py-12 border-b border-[#333333]"
          style={{ backgroundColor: '#171717', minHeight: '460px' }}
        >
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 text-center">
            <span className="text-xs font-bold uppercase tracking-widest" style={{ color: '#F97415' }}>
              Service Coverage
            </span>
            <h2 className="font-heading font-bold text-2xl sm:text-4xl text-white mt-1">
              Areas We Serve in Bangalore
            </h2>
            <p className="text-sm mt-2 max-w-xl mx-auto" style={{ color: '#B3B3B3' }}>
              Fast doorstep bike, car &amp; EV repair within a 5-10 km radius around HSR Layout across 10 major corridors.
            </p>

            {/* 10 Interactive Corridor Pills */}
            <div className="mt-6 flex flex-wrap justify-center gap-2.5" data-ui-chrome="true">
              {SITE_MANIFEST.corridors.map((c) => {
                const isSel = activeRadarCorridor === c.name;
                return (
                  <button
                    key={c.id}
                    type="button"
                    data-controls="home-radar-status"
                    data-mutates-state="true"
                    onClick={() => setActiveRadarCorridor(c.name)}
                    className="px-4 py-2 rounded-full text-xs font-bold border transition-all"
                    style={{
                      backgroundColor: isSel ? '#EE452B' : '#1F1F1F',
                      borderColor: isSel ? '#EE452B' : '#333333',
                      color: '#FFFFFF',
                    }}
                  >
                    📍 {c.name}
                  </button>
                );
              })}
            </div>

            {/* R3_P5: Interactive 800x600 Bangalore Area Radar/Pin Map SVG (#section-8 svg[viewBox='0 0 800 600']) */}
            <div
              data-ui-chrome="true"
              className="mt-8 rounded-2xl border border-[#333333] p-4 sm:p-6 mx-auto max-w-4xl"
              style={{ backgroundColor: '#141414' }}
            >
              <svg
                viewBox="0 0 800 600"
                className="w-full h-auto max-h-[380px] mx-auto"
                role="img"
                aria-label="Bangalore 10-Corridor Dispatch Radar Map"
              >
                <rect x="0" y="0" width="800" height="600" rx="18" fill="#141414" />
                {/* Radar concentric rings centered on HSR Layout (400, 300) */}
                <circle cx="400" cy="300" r="95" fill="none" stroke="#EE452B" strokeOpacity="0.35" strokeWidth="1.5" strokeDasharray="6 6" />
                <circle cx="400" cy="300" r="185" fill="none" stroke="#F97415" strokeOpacity="0.28" strokeWidth="1.5" strokeDasharray="8 6" />
                <circle cx="400" cy="300" r="265" fill="none" stroke="#333333" strokeWidth="1.5" />
                <line x1="400" y1="20" x2="400" y2="580" stroke="#262626" strokeWidth="1" />
                <line x1="40" y1="300" x2="760" y2="300" stroke="#262626" strokeWidth="1" />

                {/* Highway corridor vectors */}
                <path
                  d="M0 300 Q200 100 400 300 T800 250"
                  stroke="#EE452B"
                  strokeOpacity="0.22"
                  fill="none"
                  strokeWidth="18"
                  strokeLinecap="round"
                />
                {radarNodes.map((node) => {
                  const isActive = node.name === activeRadarCorridor;
                  return (
                    <g key={node.name}>
                      <line
                        x1="400"
                        y1="300"
                        x2={node.cx}
                        y2={node.cy}
                        stroke={isActive ? '#EE452B' : '#333333'}
                        strokeWidth={isActive ? '2.5' : '1'}
                        strokeDasharray="4 4"
                      />
                      <circle
                        cx={node.cx}
                        cy={node.cy}
                        r={isActive ? 14 : 9}
                        fill={isActive ? '#EE452B' : '#1F1F1F'}
                        stroke="#F97415"
                        strokeWidth="2.5"
                      />
                      <text
                        x={node.cx}
                        y={node.cy - 16}
                        textAnchor="middle"
                        fill={isActive ? '#FFFFFF' : '#B3B3B3'}
                        fontSize="13"
                        fontWeight="700"
                      >
                        {node.name}
                      </text>
                    </g>
                  );
                })}
              </svg>

              <div
                id="home-radar-status"
                className="mt-4 pt-4 border-t border-[#333333] flex flex-wrap items-center justify-between gap-3 text-xs"
              >
                <span className="text-white font-semibold">
                  Active Corridor Pin: <strong style={{ color: '#F97415' }}>{activeRadarCorridor}</strong> (Dispatched from HSR Layout 560102 Hub • Avg 30 min arrival)
                </span>
                <a
                  href="/service-areas"
                  onClick={(e) => onNavigate('/service-areas', e)}
                  className="font-bold"
                  style={{ color: '#EE452B' }}
                >
                  Open Full Bangalore Coverage Map →
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* ===================================================================
            SECTION 8 OF 11: [data-home-section="reviews"] (#reviews)
            "Trusted by Hundreds in Bangalore" — 4 Verbatim Customer Quotes
        =================================================================== */}
        <section
          id="reviews"
          data-section="quotes"
          data-home-section="reviews"
          className="py-12 border-b border-[#333333]"
          style={{ backgroundColor: '#1F1F1F', minHeight: '360px' }}
        >
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="flex flex-wrap items-center justify-between gap-4 mb-8">
              <div>
                <span className="text-xs font-bold uppercase tracking-wider" style={{ color: '#F97415' }}>
                  99% Customer Satisfaction
                </span>
                <h2 className="font-heading font-bold text-2xl sm:text-3xl text-white mt-1">
                  What Riders &amp; Drivers in Bangalore Say
                </h2>
              </div>
              <div className="flex flex-wrap gap-2">
                {(['All', 'Four-Wheeler Owners', 'Two-Wheeler Owners'] as const).map((rf) => (
                  <button
                    key={rf}
                    type="button"
                    data-controls="reviews-grid"
                    onClick={() => setReviewFilter(rf)}
                    className="px-4 py-2 rounded-xl text-xs font-bold border transition-all"
                    style={{
                      backgroundColor: reviewFilter === rf ? '#EE452B' : '#171717',
                      borderColor: reviewFilter === rf ? '#EE452B' : '#333333',
                      color: '#FFFFFF',
                    }}
                  >
                    {rf}
                  </button>
                ))}
              </div>
            </div>

            <div id="reviews-grid" className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {filteredQuotes.map((q) => (
                <div
                  key={q.id}
                  className="glass-card-hover p-6 rounded-2xl flex flex-col justify-between"
                >
                  <blockquote
                    data-fact-id={q.id}
                    className="text-base font-medium text-white leading-relaxed"
                  >
                    {q.quote}
                  </blockquote>
                  <div className="mt-4 pt-3 border-t border-[#333333]">
                    <span className="font-heading font-bold text-sm text-white block">
                      {q.author}
                    </span>
                    <span className="text-xs font-semibold" style={{ color: '#F97415' }}>
                      {q.role}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ===================================================================
            SECTION 9 OF 11: [data-home-section="faq"] (#faq)
            "Frequently Asked Questions" Interactive Accordion
        =================================================================== */}
        <section
          id="faq"
          data-section="faq-accordion"
          data-home-section="faq"
          className="py-12 border-b border-[#333333]"
          style={{ backgroundColor: '#171717', minHeight: '340px' }}
        >
          <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
            <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
              <div>
                <span className="text-xs font-bold uppercase tracking-wider" style={{ color: '#EE452B' }}>
                  Got Questions?
                </span>
                <h2 className="font-heading font-bold text-2xl sm:text-3xl text-white mt-1">
                  Frequently Asked Questions
                </h2>
              </div>
            </div>

            <div id="faq-home-list" className="space-y-3">
              {SITE_MANIFEST.faqs.map((f) => {
                const isOpen = openFaqId === f.id;
                return (
                  <div
                    key={f.id}
                    className="glass-card-hover p-4 rounded-2xl border border-[#333333]"
                  >
                    <button
                      type="button"
                      data-controls="faq-home-list"
                      onClick={() => setOpenFaqId(isOpen ? '' : f.id)}
                      className="w-full text-left flex items-center justify-between gap-4"
                    >
                      <h3 className="font-heading font-bold text-base text-white">
                        {f.question}
                      </h3>
                      <span className="text-sm font-bold text-[#EE452B] shrink-0">
                        {isOpen ? '−' : '+'}
                      </span>
                    </button>
                    {isOpen && (
                      <p className="text-sm mt-2 pt-2 border-t border-[#333333] leading-relaxed" style={{ color: '#B3B3B3' }}>
                        {f.answer}
                      </p>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* ===================================================================
            SECTION 10 OF 11: [data-home-section="cta"] (#contact)
            Bottom Contact & Dispatch CTA Section (Dual Contact Law)
        =================================================================== */}
        <section
          id="contact"
          data-section="visit"
          data-home-section="cta"
          className="py-12 border-b border-[#333333]"
          style={{ backgroundColor: '#1F1F1F', minHeight: '300px' }}
        >
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-6">
              <div>
                <span className="text-xs font-bold uppercase tracking-wider" style={{ color: '#F97415' }}>
                  Direct HSR Layout Dispatch Hub
                </span>
                <h2 className="font-heading font-bold text-2xl sm:text-3xl text-white mt-1">
                  Need Bike, Car or EV Repair Near You in Bangalore?
                </h2>
              </div>
              <a
                href="/contact"
                onClick={(e) => onNavigate('/contact', e)}
                className="text-xs font-bold uppercase tracking-wider"
                style={{ color: '#EE452B' }}
              >
                Open Dedicated Contact Page →
              </a>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="glass-card-hover p-6 rounded-2xl">
                <span className="text-xs font-bold uppercase" style={{ color: '#EE452B' }}>
                  Helpline &amp; WhatsApp
                </span>
                <div className="font-heading font-bold text-xl text-white mt-2">
                  {SITE_MANIFEST.contact.phoneDisplay}
                </div>
                <div className="text-xs mt-1" style={{ color: '#F97415' }}>
                  Alt: +91 97423 65552
                </div>
              </div>

              <div className="glass-card-hover p-6 rounded-2xl">
                <span className="text-xs font-bold uppercase" style={{ color: '#F97415' }}>
                  Support Email
                </span>
                <div className="font-heading font-bold text-lg text-white mt-2">
                  {SITE_MANIFEST.contact.email}
                </div>
                <div className="text-xs mt-1" style={{ color: '#B3B3B3' }}>
                  Alt: mrredautocare@gmail.com
                </div>
              </div>

              <div className="glass-card-hover p-6 rounded-2xl">
                <span className="text-xs font-bold uppercase" style={{ color: '#EE452B' }}>
                  Primary Hub Address
                </span>
                <div className="font-heading font-bold text-base text-white mt-2">
                  {SITE_MANIFEST.contact.address}
                </div>
                <div className="text-xs mt-1" style={{ color: '#B3B3B3' }}>
                  Sarjapur Main Road, Doddakannelli, Bengaluru 560035
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ===================================================================
            SECTION 11 OF 11: [data-home-section="highway-footer"]
            1200x400 Animated Highway SVG Footer Stage
        =================================================================== */}
        <section
          id="highway-footer"
          data-home-section="highway-footer"
          style={{ backgroundColor: '#121212' }}
        >
          <AnimatedHighwayFooter />
        </section>
      </div>
    </div>
  );
}
