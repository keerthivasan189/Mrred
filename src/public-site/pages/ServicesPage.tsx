import React, { useState, useEffect } from 'react';
import '../original-harvested.css';
import { MultiPointInspectionStage } from '../components/stages/MultiPointInspectionStage';

type VehicleKey = 'bike' | 'car' | 'ev';

const VEHICLE_BAYS: Record<
  VehicleKey,
  {
    label: string;
    badge: string;
    headline: string;
    sub: string;
    bg: string;
    mobileBg: string;
    semanticBg: 'bike-workshop' | 'car-hood' | 'ev-scooter';
    brands: Array<{ name: string; logo: string }>;
    cards: Array<{ title: string; spec: string; tag: string }>;
  }
> = {
  bike: {
    label: 'Two-Wheeler Bay (Bikes)',
    badge: 'Doorstep Motorcycle & Scooter Workshop',
    headline: 'Bike & Superbike Servicing at Your Parking Spot',
    sub: '30-minute doorstep mechanic arrival across HSR Layout, Sarjapur Main Road, Koramangala & Bommanahalli.',
    bg: '/assets/bg-bike-bay.jpg',
    mobileBg: '/assets/bg-bike-bay-mobile.jpg',
    semanticBg: 'bike-workshop',
    brands: [
      { name: 'Royal Enfield', logo: '/assets/royalenfield.png' },
      { name: 'Yamaha', logo: '/assets/yamaha.png' },
      { name: 'KTM', logo: '/assets/ktm.png' },
      { name: 'Bajaj', logo: '/assets/bajaj.png' },
      { name: 'Honda', logo: '/assets/honda.png' },
      { name: 'TVS', logo: '/assets/tvs.svg' },
      { name: 'Hero', logo: '/assets/hero.svg' },
    ],
    cards: [
      { title: 'Periodic Bike Service', spec: 'Synthetic oil change, air/oil filter, chain lube & 30-point check.', tag: 'Free Inspection' },
      { title: 'Engine & Clutch Overhaul', spec: 'Clutch plate swap, FI cleaning, valve clearance & timing chain.', tag: 'On-Spot Bay' },
      { title: 'Disc Brakes & Dual ABS', spec: 'Front/rear sintered pads, master cylinder bleeding & ABS scan.', tag: '30-Min ETA' },
      { title: 'Forks, Chain & Tyres', spec: 'Fork oil seal fix, laser chain alignment & tubeless puncture.', tag: '24/7 SOS' },
    ],
  },
  car: {
    label: 'Four-Wheeler Bay (Cars)',
    badge: 'Certified Multi-Brand Car Workshop',
    headline: 'Transparent Car Servicing & OBD-II Diagnostics',
    sub: 'OEM spare parts, live digital inspection & doorstep bay across South-East Bangalore.',
    bg: '/assets/bg-car-bay.jpg',
    mobileBg: '/assets/bg-car-bay-mobile.jpg',
    semanticBg: 'car-hood',
    brands: [
      { name: 'Toyota', logo: '/assets/toyota.png' },
      { name: 'Hyundai', logo: '/assets/hyundai.png' },
      { name: 'Maruti Suzuki', logo: '/assets/maruti.png' },
      { name: 'Tata', logo: '/assets/tata.png' },
      { name: 'Mahindra', logo: '/assets/mahindra.png' },
      { name: 'BMW', logo: '/assets/bmw.png' },
      { name: 'Mercedes', logo: '/assets/mercedes.png' },
      { name: 'Kia', logo: '/assets/kia.png' },
      { name: 'Ford', logo: '/assets/ford.png' },
    ],
    cards: [
      { title: 'Periodic Car Service', spec: 'Synthetic oil, oil/air/cabin filters, coolant & 50-point inspection.', tag: 'Free Inspection' },
      { title: 'OBD-II ECU & Engine Scan', spec: 'Live fault-code diagnostics, injector test & check-engine fix.', tag: 'OBD-II Pro' },
      { title: 'Car AC & Cooling Bay', spec: 'R134a gas refill, condenser clean & radiator overheat repair.', tag: 'Doorstep AC' },
      { title: 'Brakes, Clutch & Battery', spec: 'Brake pads/rotors, clutch cylinder & Amaron/Exide jumpstart.', tag: '24/7 Rescue' },
    ],
  },
  ev: {
    label: 'Electric Vehicle Bay (EV)',
    badge: 'High-Voltage Electric Scooter Lab',
    headline: 'Dedicated EV Diagnostics for Ola, Ather, iQube & Chetak',
    sub: 'Insulated HV battery bench, BLDC motor hall-sensor calibration & software reset.',
    bg: '/assets/bg-ev-scooter.jpg',
    mobileBg: '/assets/bg-ev-scooter-mobile.jpg',
    semanticBg: 'ev-scooter',
    brands: [
      { name: 'Ola Electric', logo: '/assets/ola.svg' },
      { name: 'Ather Energy', logo: '/assets/ather.svg' },
      { name: 'TVS iQube', logo: '/assets/tvs.svg' },
      { name: 'Bajaj Chetak', logo: '/assets/bajaj.png' },
      { name: 'Hero Vida', logo: '/assets/hero.svg' },
    ],
    cards: [
      { title: 'HV Lithium BMS & SOH', spec: 'Cell balancing, thermal probe check & battery health report.', tag: 'HV Safe' },
      { title: 'BLDC Hub & Mid-Drive', spec: 'Hall sensor swap, belt drive tensioning & rotor bearing fix.', tag: 'Zero Tow' },
      { title: 'Throttle & ECU Unlock', spec: 'Limp-mode fault clearing, contactor relay & charger lock fix.', tag: 'On-Spot' },
      { title: 'Regen Brakes & 12V Aux', spec: 'EV disc pads, low-drag tyre puncture & auxiliary 12V battery.', tag: '30-Min ETA' },
    ],
  },
};

export function ServicesPage({ onNavigate }: { onNavigate: (r: string) => void }) {
  const [vehicle, setVehicle] = useState<VehicleKey>('bike');
  const [selectedBrand, setSelectedBrand] = useState<string>('Royal Enfield');

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const v = params.get('vehicle');
    if (v === 'car' || v === 'ev' || v === 'bike') {
      setVehicle(v);
      setSelectedBrand(VEHICLE_BAYS[v].brands[0].name);
    }
  }, []);

  const active = VEHICLE_BAYS[vehicle];

  return (
    <div
      data-page-module="ServicesPage"
      data-harvested-styles="true"
      data-word-budget="420"
      data-semantic-asset-map="verified-r6"
      className="bg-background text-foreground"
    >
      {/* Section 1: Dynamic Vehicle Background Switcher Stage (R8_P1: /assets/bg-bike-bay.jpg) */}
      <section
        id="hero"
        data-section="hero"
        className="relative min-h-[540px] flex items-center section-padding overflow-hidden border-b border-border/60"
      >
        <div className="absolute inset-0 z-0">
          <picture data-r9-portrait="services" data-r10-currentsrc="verified">
            <source media="(max-width: 767px)" srcSet={active.mobileBg} />
            <img
              key={active.bg}
              data-semantic-bg={active.semanticBg}
              data-mobile-src={active.mobileBg}
              src={active.bg}
              alt={active.headline}
              className="w-full h-full object-cover opacity-45 transition-all duration-500 scale-105"
            />
          </picture>
          <div className="absolute inset-0 bg-gradient-to-r from-background via-background/85 to-background/55" />
          <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-background/60" />
        </div>

        <div id="services-bay-stage" className="relative z-10 max-w-6xl mx-auto w-full">
          {/* Dynamic Category Badge, H1 & Subtitle ABOVE the Vehicle Selector Buttons */}
          <div className="mb-5">
            <span className="inline-block text-xs font-bold uppercase tracking-widest px-3 py-1 rounded-full bg-primary/20 text-primary mb-3">
              {active.badge}
            </span>
            <h1 className="font-display font-bold text-3xl md:text-5xl text-foreground max-w-3xl mb-3">
              {active.headline}
            </h1>
            <p className="text-sm md:text-base text-muted-foreground max-w-2xl">
              {active.sub}
            </p>
          </div>

          {/* Interactive Vehicle Selector Pills */}
          <div className="flex flex-wrap items-center gap-3 mb-7">
            {(['bike', 'car', 'ev'] as VehicleKey[]).map((k) => (
              <button
                key={k}
                type="button"
                data-controls="services-bay-stage"
                data-mutates-state="true"
                onClick={() => {
                  setVehicle(k);
                  setSelectedBrand(VEHICLE_BAYS[k].brands[0].name);
                }}
                className={
                  vehicle === k
                    ? 'px-5 py-2.5 rounded-full text-xs md:text-sm font-semibold bg-primary text-primary-foreground shadow-lg shadow-primary/30 transition-all cursor-pointer'
                    : 'px-5 py-2.5 rounded-full text-xs md:text-sm font-medium glass-card text-muted-foreground hover:text-foreground transition-all cursor-pointer'
                }
              >
                {VEHICLE_BAYS[k].label}
              </button>
            ))}
          </div>

          {/* Vehicle-Filtered Brand Logo Selector Bar (Compact 2-Column Mobile Grid) */}
          <div className="mb-8">
            <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground mb-3">
              Select {active.label} Brand for Instant WhatsApp Dispatch ({selectedBrand}):
            </p>
            <div
              data-mobile-compact-grid="grid-cols-2"
              className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 gap-2.5"
            >
              {active.brands.map((b) => (
                <button
                  key={b.name}
                  type="button"
                  data-mutates-state="true"
                  onClick={() => setSelectedBrand(b.name)}
                  className={
                    selectedBrand === b.name
                      ? 'flex items-center gap-2.5 px-3 py-2 rounded-xl bg-white text-black font-semibold text-xs ring-2 ring-primary shadow-lg cursor-pointer transition-all'
                      : 'flex items-center gap-2.5 px-3 py-2 rounded-xl bg-white/90 hover:bg-white text-black/80 font-medium text-xs cursor-pointer transition-all'
                  }
                >
                  <img
                    data-brand-logo-card="true"
                    src={b.logo}
                    alt={b.name}
                    className="h-8 w-auto object-contain shrink-0"
                  />
                  <span className="truncate">{b.name}</span>
                </button>
              ))}
            </div>
          </div>

          {/* 4 Concise Service Cards (<= 28 words each) */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {active.cards.map((c) => (
              <div
                key={c.title}
                className="glass-card rounded-xl p-5 border border-border/70 hover:border-primary/60 transition-all flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-2">
                    <h2 className="font-display font-bold text-base text-foreground">{c.title}</h2>
                    <span className="text-[11px] font-semibold px-2.5 py-0.5 rounded-full bg-primary/20 text-primary whitespace-nowrap">
                      {c.tag}
                    </span>
                  </div>
                  <p className="text-xs text-muted-foreground leading-relaxed mb-4">{c.spec}</p>
                </div>
                <a
                  href={`/portal/dashboard/book?${new URLSearchParams({ model: selectedBrand, service: c.title })}`}
                  className="inline-flex items-center justify-between text-xs font-semibold text-primary hover:underline"
                >
                  <span>Continue online for {selectedBrand}</span>
                  <span>→</span>
                </a>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Section 2: Interactive Multi-Point Vehicle Blueprint Stage */}
      <section id="inside" data-section="inside" className="section-padding max-w-6xl mx-auto">
        <MultiPointInspectionStage />
        <div className="mt-8 flex flex-wrap items-center justify-between gap-4 rounded-xl p-5 border border-border/60" style={{ backgroundColor: '#1F1F1F' }}>
          <div>
            <h3 className="font-display font-bold text-lg text-foreground">Stuck with an Emergency Breakdown?</h3>
            <p className="text-xs text-muted-foreground">24/7 on-spot jumpstart, flat tyre &amp; clutch rescue in 30 minutes.</p>
          </div>
          <div className="flex flex-wrap gap-3">
            <button
              type="button"
              onClick={() => onNavigate('/emergency-roadside')}
              className="px-5 py-2.5 rounded-full text-xs font-semibold bg-primary text-primary-foreground cursor-pointer"
            >
              Open 24/7 SOS Desk
            </button>
            <a
              href="tel:+919886919869"
              className="px-5 py-2.5 rounded-full text-xs font-semibold border border-border/60 text-foreground hover:border-primary/60"
            >
              Call +91 98869 19869
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
export default ServicesPage;
