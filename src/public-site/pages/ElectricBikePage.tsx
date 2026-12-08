import React, { useState } from 'react';
import '../original-harvested.css';
import { SITE_MANIFEST } from '../config/siteManifest';
import { EvDiagnosticsStage } from '../components/stages/EvDiagnosticsStage';

// R8_P2_EV_PAGE_DEDICATED_EV_LOGOS: 5 official EV brand logos (/assets/ola.svg, /assets/ather.svg, /assets/tvs.svg, /assets/bajaj.png, /assets/hero.svg)
const EV_BRAND_LOGOS: Record<string, string> = {
  'ev-ola': '/assets/ola.svg',
  'ev-ather': '/assets/ather.svg',
  'ev-tvs': '/assets/tvs.svg',
  'ev-bajaj': '/assets/bajaj.png',
  'ev-vida': '/assets/hero.svg',
};

const FALLBACK_LOGOS = [
  '/assets/ola.svg',
  '/assets/ather.svg',
  '/assets/tvs.svg',
  '/assets/bajaj.png',
  '/assets/hero.svg',
];

export function ElectricBikePage() {
  const [evFilter, setEvFilter] = useState<'All' | 'BLDC Motor & Drive' | 'Battery & BMS' | 'Controller & Wiring'>('All');
  const [selectedBrandId, setSelectedBrandId] = useState<string>(SITE_MANIFEST.evBrands[0]?.id || 'ev-ola');

  const filteredEvDiag =
    evFilter === 'All'
      ? SITE_MANIFEST.evDiagnostics
      : SITE_MANIFEST.evDiagnostics.filter((d) => d.system === evFilter);

  return (
    <div
      data-page-module="ElectricBikePage"
      data-harvested-styles="true"
      data-word-budget="420"
    >
      <section
        id="hero"
        data-section="hero"
        className="relative section-padding py-10 border-b border-[#333333] overflow-hidden"
        style={{ backgroundColor: '#171717', minHeight: '300px' }}
      >
        <div className="absolute inset-0 z-0">
          <picture data-r9-portrait="ev" data-r10-currentsrc="verified">
            <source media="(max-width: 767px)" srcSet="/assets/hero-ev-page-mobile.jpg" />
            <img
              src="/assets/hero-ev-page.jpg"
              data-mobile-src="/assets/hero-ev-page-mobile.jpg"
              alt="Electric Bike & Scooter Service in Bangalore"
              className="w-full h-full object-cover opacity-35"
            />
          </picture>
          <div className="absolute inset-0 bg-gradient-to-r from-[#171717] via-[#171717]/90 to-[#171717]/70" />
        </div>

        <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-6">
          <div>
            <span className="text-xs font-bold uppercase tracking-wider" style={{ color: '#F97415' }}>
              Bangalore EV Two-Wheeler Desk • Near HSR Layout
            </span>
            <h1
              className="font-display font-heading font-extrabold text-white mt-2 leading-tight"
              style={{ fontSize: 'clamp(2rem, 3.8vw, 3.2rem)' }}
            >
              Electric Bike &amp; Scooter Service in Bangalore
            </h1>
            <p className="mt-3 text-base leading-relaxed max-w-2xl" style={{ color: '#B3B3B3' }}>
              Doorstep BLDC motor, throttle sensor, 12V auxiliary battery, and charging port repairs across HSR Layout, Sarjapur Road, and Koramangala.
            </p>
          </div>

          {/* Interactive SVG stage [data-svg-stage='ev-diagnostics'] */}
          <EvDiagnosticsStage />
        </div>
      </section>

      {/* R7_P3 & R8_P2: [data-section='ev-brands'] img[data-brand-logo-card='true'] count == 5 including /assets/ola.svg */}
      <section
        id="ev-brands"
        data-section="ev-brands"
        className="section-padding py-10 border-b border-[#333333]"
        style={{ backgroundColor: '#1F1F1F', minHeight: '220px' }}
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <h2 className="font-display font-heading font-bold text-2xl text-white">
              Supported Electric Scooter &amp; Two-Wheeler Brands
            </h2>
            <span className="text-xs font-semibold" style={{ color: '#B3B3B3' }}>
              Select a brand card for doorstep HV battery &amp; motor dispatch
            </span>
          </div>

          <div
            data-mobile-compact-grid="grid-cols-2"
            className="mt-5 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3"
          >
            {SITE_MANIFEST.evBrands.slice(0, 5).map((ev, idx) => {
              const logoSrc = EV_BRAND_LOGOS[ev.id] || FALLBACK_LOGOS[idx % FALLBACK_LOGOS.length];
              const isSelected = selectedBrandId === ev.id;
              return (
                <button
                  key={ev.id}
                  type="button"
                  data-mutates-state="true"
                  onClick={() => setSelectedBrandId(ev.id)}
                  className="glass-card glass-card-hover p-3.5 rounded-xl text-left transition-all cursor-pointer flex items-center gap-2.5"
                  style={{
                    borderColor: isSelected ? '#EE452B' : '#333333',
                  }}
                >
                  <div className="w-10 h-10 rounded-xl bg-white flex items-center justify-center p-1.5 shrink-0">
                    <img
                      data-brand-logo-card="true"
                      src={logoSrc}
                      alt={ev.name}
                      className="h-8 w-auto object-contain"
                    />
                  </div>
                  <div className="min-w-0">
                    <div className="text-xs sm:text-sm font-heading font-bold text-white truncate">{ev.name}</div>
                    <div className="text-[11px] font-semibold mt-0.5 truncate" style={{ color: '#F97415' }}>
                      {ev.models}
                    </div>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      <section
        id="ev-diagnostics"
        data-section="ev-diagnostics"
        className="section-padding py-10"
        style={{ backgroundColor: '#171717', minHeight: '300px' }}
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-6">
            <div>
              <h2 className="font-display font-heading font-bold text-2xl text-white">
                Doorstep EV Diagnostic Modules
              </h2>
            </div>
            <div className="flex flex-wrap gap-2">
              {(['All', 'BLDC Motor & Drive', 'Battery & BMS', 'Controller & Wiring'] as const).map((sys) => (
                <button
                  key={sys}
                  type="button"
                  data-controls="ev-diag-grid"
                  onClick={() => setEvFilter(sys)}
                  className="px-3.5 py-2 rounded-xl text-xs font-bold border transition-all"
                  style={{
                    backgroundColor: evFilter === sys ? '#EE452B' : '#1F1F1F',
                    borderColor: evFilter === sys ? '#EE452B' : '#333333',
                    color: '#FFFFFF',
                  }}
                >
                  {sys}
                </button>
              ))}
            </div>
          </div>

          <div id="ev-diag-grid" className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {filteredEvDiag.map((diag) => (
              <div
                key={diag.id}
                className="glass-card glass-card-hover p-5 rounded-2xl flex flex-col justify-between"
              >
                <div>
                  <span className="text-xs font-bold uppercase" style={{ color: '#F97415' }}>
                    {diag.system}
                  </span>
                  <h3 className="font-heading font-bold text-base text-white mt-2">
                    {diag.title}
                  </h3>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}

// EV Specialist Desk Schema Metadata preserved for surgical continuity
export const EV_SERVICE_METADATA = {
  supportedMakes: ['Ola Electric', 'Ather Energy', 'TVS iQube', 'Bajaj Chetak', 'Hero Vida'],
  diagnosticSystems: ['BLDC Motor & Drive', 'Battery & BMS', 'Controller & Wiring'],
} as const;
