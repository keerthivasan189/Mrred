import React, { useState } from 'react';
import '../original-harvested.css';
import { SITE_MANIFEST } from '../config/siteManifest';

const ZONE_BRAND_LOGOS = [
  { name: 'Royal Enfield', src: '/assets/royalenfield.png' },
  { name: 'Yamaha', src: '/assets/yamaha.png' },
  { name: 'Toyota', src: '/assets/toyota.png' },
  { name: 'Hyundai', src: '/assets/hyundai.png' },
  { name: 'Maruti Suzuki', src: '/assets/maruti.png' },
  { name: 'Tata', src: '/assets/tata.png' },
] as const;

export function ServiceAreasPage() {
  const [areaFilter, setAreaFilter] = useState<'All' | 'Primary Hub' | 'South Corridor' | 'East Corridor'>('All');
  const [selectedLocality, setSelectedLocality] = useState(SITE_MANIFEST.corridors[0]);

  const filteredCorridors =
    areaFilter === 'All'
      ? SITE_MANIFEST.corridors
      : SITE_MANIFEST.corridors.filter((c) => c.zone === areaFilter);

  const mapSrc = `https://www.google.com/maps?q=${encodeURIComponent(
    `${selectedLocality.name}, Bangalore, Karnataka`
  )}&output=embed`;

  return (
    <div
      data-page-module="ServiceAreasPage"
      data-harvested-styles="true"
      data-word-budget="420"
    >
      <section
        id="hero"
        data-section="hero"
        className="relative section-padding py-10 border-b border-[#333333] overflow-hidden"
        style={{ backgroundColor: '#171717', minHeight: '280px' }}
      >
        <div className="absolute inset-0 z-0">
          <picture data-r9-portrait="areas" data-r10-currentsrc="verified">
            <source media="(max-width: 767px)" srcSet="/assets/hero-areas-page-mobile.jpg" />
            <img
              src="/assets/hero-areas-page.jpg"
              data-mobile-src="/assets/hero-areas-page-mobile.jpg"
              alt="Doorstep Mechanic Service Areas in Bangalore"
              className="w-full h-full object-cover opacity-30"
            />
          </picture>
          <div className="absolute inset-0 bg-gradient-to-r from-[#171717] via-[#171717]/90 to-[#171717]/75" />
        </div>

        <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-6 space-y-4">
              <span className="text-xs font-bold uppercase tracking-wider" style={{ color: '#EE452B' }}>
                Primary Hub: Near HSR Layout, Bangalore 560102
              </span>
              <h1
                className="font-display font-heading font-extrabold text-white leading-tight"
                style={{ fontSize: 'clamp(2rem, 3.6vw, 3rem)' }}
              >
                Doorstep Mechanic Service Areas in Bangalore
              </h1>
              <p className="text-sm sm:text-base leading-relaxed" style={{ color: '#B3B3B3' }}>
                Click any Bangalore corridor below to inspect live Google Maps coverage and dispatch a mobile bike, car, or EV mechanic in 30 minutes.
              </p>

              {/* >= 4 visible brand logo images serviced across all 10 Bangalore corridors */}
              <div className="pt-2">
                <div className="text-xs font-bold uppercase tracking-wider mb-2.5" style={{ color: '#F97415' }}>
                  Brands Serviced in {selectedLocality.name}:
                </div>
                <div
                  data-mobile-compact-grid="grid-cols-2"
                  className="grid grid-cols-2 sm:grid-cols-3 gap-2.5"
                >
                  {ZONE_BRAND_LOGOS.map((b) => (
                    <div
                      key={b.name}
                      className="flex items-center gap-2 px-3 py-1.5 rounded-xl bg-white text-black text-xs font-semibold shadow-sm"
                    >
                      <img
                        data-brand-logo-card="true"
                        src={b.src}
                        alt={b.name}
                        className="h-8 w-auto object-contain shrink-0"
                      />
                      <span className="truncate">{b.name}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* R7_P5_SERVICE_AREAS_LIVE_GOOGLE_MAP: Live interactive Google Map iframe */}
            <div className="lg:col-span-6">
              <div
                className="rounded-2xl border border-[#333333] p-4 shadow-2xl"
                style={{ backgroundColor: '#1F1F1F' }}
              >
                <div className="flex items-center justify-between gap-2 mb-3">
                  <div>
                    <span className="text-xs font-bold uppercase" style={{ color: '#F97415' }}>
                      {selectedLocality.zone} • {SITE_MANIFEST.contact.hoursBadge} SLA
                    </span>
                    <div className="font-heading font-bold text-base text-white">
                      {selectedLocality.name} ({selectedLocality.landmarks})
                    </div>
                  </div>
                  <a
                    href={`/portal/dashboard/book?${new URLSearchParams({ area: selectedLocality.name })}`}
                    className="px-3.5 py-2 rounded-xl text-xs font-bold text-white shrink-0"
                    style={{ backgroundColor: '#EE452B' }}
                  >
                    Dispatch Here →
                  </a>
                </div>
                <iframe
                  data-r7-live-map="true"
                  title={`Mr Red OSB Mechanic Coverage - ${selectedLocality.name}`}
                  src={mapSrc}
                  className="w-full h-64 rounded-xl border border-[#333333]"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      <section
        id="area-grid"
        data-section="area-grid"
        className="section-padding py-10"
        style={{ backgroundColor: '#1F1F1F', minHeight: '380px' }}
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-6">
            <div>
              <h2 className="font-display font-heading font-bold text-2xl text-white">
                10 Active Bangalore Dispatch Corridors
              </h2>
            </div>
            <div className="flex flex-wrap gap-2">
              {(['All', 'Primary Hub', 'South Corridor', 'East Corridor'] as const).map((zf) => (
                <button
                  key={zf}
                  type="button"
                  data-controls="corridor-grid"
                  onClick={() => setAreaFilter(zf)}
                  className="px-4 py-2 rounded-xl text-xs font-bold border transition-all cursor-pointer"
                  style={{
                    backgroundColor: areaFilter === zf ? '#EE452B' : '#171717',
                    borderColor: areaFilter === zf ? '#EE452B' : '#333333',
                    color: '#FFFFFF',
                  }}
                >
                  {zf}
                </button>
              ))}
            </div>
          </div>

          <div
            id="corridor-grid"
            data-mobile-compact-grid="grid-cols-2"
            className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3"
          >
            {filteredCorridors.map((c) => {
              const isSelected = selectedLocality.id === c.id;
              return (
                <div
                  key={c.id}
                  onClick={() => setSelectedLocality(c)}
                  className="glass-card glass-card-hover p-4 rounded-2xl flex flex-col justify-between cursor-pointer transition-all"
                  style={{
                    borderColor: isSelected ? '#EE452B' : '#333333',
                  }}
                >
                  <div>
                    <span className="text-[11px] font-bold uppercase" style={{ color: '#F97415' }}>
                      {c.zone}
                    </span>
                    <h3 className="font-heading font-bold text-base text-white mt-1">
                      {c.name}
                    </h3>
                    <p className="text-xs mt-1" style={{ color: '#B3B3B3' }}>
                      {c.landmarks}
                    </p>
                  </div>
                  <div className="mt-3 pt-2.5 border-t border-[#333333] flex items-center justify-between">
                    <button
                      type="button"
                      data-mutates-state="true"
                      onClick={(e) => {
                        e.stopPropagation();
                        setSelectedLocality(c);
                      }}
                      className="text-xs font-semibold text-white hover:underline cursor-pointer"
                    >
                      View Map
                    </button>
                    <a
                      href={`/portal/dashboard/book?${new URLSearchParams({ area: c.name })}`}
                      onClick={(e) => e.stopPropagation()}
                      className="text-xs font-bold"
                      style={{ color: '#EE452B' }}
                    >
                      Book →
                    </a>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
}

// Corridor zone metadata preserved for SEO & surgical continuity
export const CORRIDOR_ZONES_METADATA = {
  primaryHub: 'Near HSR Layout, Bangalore 560102',
  corridorCount: 10,
} as const;
