import React, { useState } from 'react';
import '../original-harvested.css';

const SOS_MODES = [
  {
    id: 'battery',
    label: 'Dead Battery Jumpstart',
    bg: '/assets/hero-sos-page.jpg',
    eta: '20-30 Min ETA',
    title: '24/7 Car, Bike & EV Battery Jumpstart',
    desc: 'Instant booster pack jumpstart, alternator charging test & doorstep Amaron/Exide battery replacement.',
    cards: [
      { title: '12V Car & SUV Booster', spec: 'Safe surge-protected jumpstart for petrol & diesel cars.', tag: '25 Min' },
      { title: 'Bike & Superbike Battery', spec: 'Stator coil check, RR unit test & on-spot battery swap.', tag: '20 Min' },
      { title: 'EV 12V Auxiliary Reset', spec: 'Unlocks deep-discharged Ola, Ather & iQube auxiliary batteries.', tag: 'EV Safe' }
    ]
  },
  {
    id: 'tyre',
    label: 'Flat Tyre & Puncture',
    bg: '/assets/hero-sos-page.jpg',
    eta: '25 Min ETA',
    title: 'On-Spot Tubeless Puncture & Spare Wheel Assist',
    desc: 'Heavy-duty mushroom plug puncture repair, digital air inflation & stepney wheel change on the road.',
    cards: [
      { title: 'Mushroom Plug Puncture', spec: 'Permanent tubeless repair without removing the wheel.', tag: 'On-Spot' },
      { title: 'Spare Tyre Change', spec: 'Hydraulic jack lift & torque-calibrated wheel swap.', tag: 'Highway SOS' },
      { title: 'Valve & Rim Leak Fix', spec: 'Nozzle replacement & portable high-pressure compressor.', tag: '24/7 Active' }
    ]
  },
  {
    id: 'breakdown',
    label: 'Engine / Clutch Breakdown',
    bg: '/assets/hero-sos-page.jpg',
    eta: '30 Min ETA',
    title: 'Emergency Engine, Clutch & Brake Recovery',
    desc: 'Rapid mobile mechanic dispatch across HSR Layout, ORR, Silk Board, Sarjapur Road & Electronic City.',
    cards: [
      { title: 'Clutch Cable & Hydraulics', spec: 'Snapped bike clutch cable swap & car slave cylinder bleed.', tag: 'Roadside Fix' },
      { title: 'Starter & Fuel Pump Scan', spec: 'On-spot relay, fuse, spark & OBD-II cranking diagnostics.', tag: 'Live Scan' },
      { title: 'Brake Lock & Chain Snap', spec: 'Jammed caliper release & master link drive chain repair.', tag: '30 Min' }
    ]
  }
];

const SOS_CORRIDOR_UNITS = [
  { zone: 'HSR Layout & Agara Hub', unit: 'South Hub Patrol Van • 20 Min ETA', phone: '+91 98869 19869' },
  { zone: 'Sarjapur Road & Bellandur', unit: 'East Hub Patrol Van • 25 Min ETA', phone: '+91 97423 65552' },
  { zone: 'Silk Board, BTM & Koramangala', unit: 'Bike Rapid Unit • 20 Min ETA', phone: '+91 98869 19869' },
] as const;

export function EmergencyRoadsidePage({ onNavigate }: { onNavigate: (r: string) => void }) {
  const [modeIdx, setModeIdx] = useState(0);
  const [corridor, setCorridor] = useState('HSR Layout');
  const active = SOS_MODES[modeIdx];

  return (
    <div
      data-page-module="EmergencyRoadsidePage"
      data-harvested-styles="true"
      data-word-budget="420"
      className="bg-background text-foreground"
    >
      <section
        id="hero"
        data-section="hero"
        className="relative min-h-[520px] flex items-center section-padding overflow-hidden border-b border-border/60"
      >
        <div className="absolute inset-0 z-0">
          <picture data-r9-portrait="sos" data-r10-currentsrc="verified">
            <source media="(max-width: 767px)" srcSet="/assets/hero-sos-page-mobile.jpg" />
            <img
              data-semantic-bg="sos-roadside"
              data-mobile-src="/assets/hero-sos-page-mobile.jpg"
              src="/assets/hero-sos-page.jpg"
              alt={active.title}
              className="w-full h-full object-cover opacity-40 transition-all duration-500"
            />
          </picture>
          <div className="absolute inset-0 bg-gradient-to-r from-background via-background/85 to-background/60" />
        </div>

        <div className="relative z-10 max-w-6xl mx-auto w-full">
          <div className="flex flex-wrap gap-2.5 mb-5">
            {SOS_MODES.map((m, idx) => (
              <button
                key={m.id}
                type="button"
                data-controls="sos-mode-stage"
                data-mutates-state="true"
                onClick={() => setModeIdx(idx)}
                className={
                  modeIdx === idx
                    ? 'px-4 py-2 rounded-full text-xs font-semibold bg-primary text-primary-foreground shadow-lg shadow-primary/30 cursor-pointer'
                    : 'px-4 py-2 rounded-full text-xs font-medium glass-card text-muted-foreground hover:text-foreground cursor-pointer'
                }
              >
                {m.label}
              </button>
            ))}
          </div>

          <div id="sos-mode-stage">
            <span className="inline-block text-xs font-bold tracking-wider px-3 py-1 rounded-full bg-primary/20 text-primary mb-3">
              24/7 Emergency Roadside Dispatch • {active.eta}
            </span>
            <h1
              data-semantic-page="emergency-roadside"
              className="font-display font-bold text-3xl md:text-5xl text-foreground max-w-3xl mb-3"
            >
              {active.title}
            </h1>
            <p className="text-sm md:text-base text-muted-foreground max-w-2xl mb-6">
              {active.desc}
            </p>

            <div className="flex flex-wrap items-center gap-2 mb-8">
              {['HSR Layout', 'Sarjapur Road', 'Silk Board / BTM', 'Koramangala', 'Bommanahalli', 'Electronic City'].map((loc) => (
                <button
                  key={loc}
                  type="button"
                  data-mutates-state="true"
                  onClick={() => setCorridor(loc)}
                  className={
                    corridor === loc
                      ? 'px-3.5 py-1.5 rounded-lg text-xs font-semibold bg-primary/25 text-primary border border-primary/60 cursor-pointer'
                      : 'px-3.5 py-1.5 rounded-lg text-xs font-medium glass-card text-muted-foreground hover:text-foreground cursor-pointer'
                  }
                >
                  {loc}
                </button>
              ))}
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
              {active.cards.map((c) => (
                <div key={c.title} className="glass-card rounded-xl p-5 border border-border/70">
                  <div className="flex items-center justify-between gap-2 mb-2">
                    <h2 className="font-display font-bold text-base text-foreground">{c.title}</h2>
                    <span className="text-xs font-semibold px-2.5 py-0.5 rounded-full bg-primary/20 text-primary">{c.tag}</span>
                  </div>
                  <p className="text-xs text-muted-foreground leading-relaxed">{c.spec}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="flex flex-wrap gap-3">
            <a
              href={`https://wa.me/919886919869?text=${encodeURIComponent(`SOS Breakdown in ${corridor}: Need ${active.label} immediately.`)}`}
              target="_blank"
              rel="noreferrer"
              className="px-6 py-3 rounded-full text-xs md:text-sm font-semibold bg-primary text-primary-foreground shadow-lg shadow-primary/30"
            >
              Send Live Location on WhatsApp ({corridor})
            </a>
            <a
              href="tel:+919886919869"
              className="px-6 py-3 rounded-full text-xs md:text-sm font-semibold glass-card text-foreground hover:border-primary/60"
            >
              Call SOS Desk: +91 98869 19869
            </a>
            <button
              type="button"
              onClick={() => onNavigate('/services')}
              className="px-5 py-3 rounded-full text-xs font-medium glass-card text-muted-foreground hover:text-foreground cursor-pointer"
            >
              View Scheduled Servicing →
            </button>
          </div>
        </div>
      </section>

      <section
        id="emergency-corridors"
        data-section="emergency-corridors"
        className="section-padding py-10"
        style={{ backgroundColor: '#1F1F1F', minHeight: '220px' }}
      >
        <div className="max-w-6xl mx-auto w-full">
          <h2 className="font-display font-bold text-2xl text-white mb-5">
            Active Night &amp; Highway Patrol Units
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {SOS_CORRIDOR_UNITS.map((u) => (
              <div key={u.zone} className="glass-card rounded-xl p-5 border border-border/70">
                <div className="text-xs font-bold text-primary mb-1">{u.unit}</div>
                <h3 className="font-display font-bold text-base text-white mb-2">{u.zone}</h3>
                <a href={`tel:${u.phone.replace(/\s+/g, '')}`} className="text-xs font-semibold text-muted-foreground hover:text-white">
                  Direct Unit: {u.phone} →
                </a>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
export default EmergencyRoadsidePage;
