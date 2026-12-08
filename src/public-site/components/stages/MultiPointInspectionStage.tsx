import React, { useState } from 'react';
import { SITE_MANIFEST } from '../../config/siteManifest';
import { VehicleDiagram } from '../VehicleDiagram';

interface HotspotItem {
  id: 'engine' | 'brakes' | 'battery' | 'tyres';
  label: string;
  systemBadge: string;
  title: string;
  summary: string;
  checks: string[];
  vehicleScope: string;
}

const INSPECTION_HOTSPOTS: HotspotItem[] = [
  {
    id: 'engine',
    label: '01 • Engine Bay',
    systemBadge: 'POWERTRAIN BAY',
    title: 'Synthetic Oil, Filter & OBD-II Scan',
    summary:
      'Doorstep engine oil flush, filter replacement, spark plug check, and handheld OBD-II fault readout.',
    checks: [
      'OEM synthetic oil & filter swap',
      'Live OBD-II ECU fault code scan',
      'Air filter & throttle body service',
    ],
    vehicleScope: 'Bikes (100cc–650cc) & Cars',
  },
  {
    id: 'brakes',
    label: '02 • Brakes & Clutch',
    systemBadge: 'HYDRAULIC SAFETY BAY',
    title: 'Disc Pads, DOT-4 Bleed & Clutch Cable',
    summary:
      'On-spot replacement of worn brake pads, snapped clutch or throttle cables, and hydraulic fluid bleeding.',
    checks: [
      'Front & rear disc pad replacement',
      'DOT-4 hydraulic brake line bleeding',
      'Clutch cable & chain tensioning',
    ],
    vehicleScope: 'All Two-Wheelers & Four-Wheelers',
  },
  {
    id: 'battery',
    label: '03 • Battery & Electrical',
    systemBadge: 'CRANKING LOAD BAY',
    title: '24/7 Jumpstart, Load Test & Battery Swap',
    summary:
      'Mobile booster jumpstarts, digital alternator voltage testing, and doorstep Amaron/Exide battery installation.',
    checks: [
      '12V portable booster jumpstart',
      'Alternator & starter relay check',
      'Doorstep battery swap & terminal coat',
    ],
    vehicleScope: 'Petrol, Diesel & Hybrid Vehicles',
  },
  {
    id: 'tyres',
    label: '04 • Tyres & Recovery',
    systemBadge: 'ROADSIDE TRACTION BAY',
    title: 'Tubeless Puncture, Stepney Swap & Forks',
    summary:
      'Rapid roadside flat-tyre plugging, valve stem replacement, and spare wheel installation across Bangalore.',
    checks: [
      'Multi-ply tubeless puncture repair',
      'Car spare wheel hydraulic jack swap',
      'Fork seal & suspension inspection',
    ],
    vehicleScope: 'Scooters, Bikes, Sedans & SUVs',
  },
];

export function MultiPointInspectionStage() {
  const [activeHotspotId, setActiveHotspotId] = useState<HotspotItem['id']>('engine');
  const activeHotspot =
    INSPECTION_HOTSPOTS.find((h) => h.id === activeHotspotId) || INSPECTION_HOTSPOTS[0];

  return (
    <div
      data-svg-stage="multi-point-inspection"
      data-clean-svg-card="true"
      data-ui-chrome="true"
      className="rounded-2xl border border-[#333333] p-5 sm:p-6"
      style={{
        background: 'linear-gradient(145deg, #1F1F1F 0%, #141414 100%)',
        boxShadow: '0 20px 50px rgba(0, 0, 0, 0.45)',
      }}
    >
      <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-[#333333]">
        <div>
          <span
            className="inline-block px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider"
            style={{ backgroundColor: 'rgba(238, 69, 43, 0.16)', color: '#EE452B' }}
          >
            4-Zone Inspection Stage
          </span>
          <h2 className="font-heading font-bold text-lg sm:text-xl text-white mt-1.5">
            Select a Subsystem Hotspot
          </h2>
        </div>
        <span className="text-xs font-semibold" style={{ color: '#F97415' }}>
          Free Doorstep Inspection • {SITE_MANIFEST.stats.responseTime} SLA
        </span>
      </div>

      {/* 4 Clickable [data-hotspot] Nodes (Proof-B R2_P2: count == 4) */}
      <div
        className="mt-5 grid grid-cols-2 lg:grid-cols-4 gap-3"
        role="tablist"
        aria-label="Multi-Point Inspection Hotspots"
      >
        {INSPECTION_HOTSPOTS.map((spot) => {
          const isSelected = spot.id === activeHotspot.id;
          return (
            <button
              key={spot.id}
              type="button"
              role="tab"
              aria-selected={isSelected}
              data-hotspot={spot.id}
              data-controls="inspection-hotspot-panel"
              data-mutates-state="true"
              onMouseEnter={() => setActiveHotspotId(spot.id)}
              onClick={() => setActiveHotspotId(spot.id)}
              className="p-3.5 rounded-xl border text-left transition-all flex items-center justify-between gap-2"
              style={{
                backgroundColor: isSelected ? '#EE452B' : '#171717',
                borderColor: isSelected ? '#EE452B' : '#333333',
                color: '#FFFFFF',
                boxShadow: isSelected ? '0 8px 24px rgba(238, 69, 43, 0.35)' : 'none',
              }}
            >
              <span className="text-xs font-bold">{spot.label}</span>
              <span
                className="w-2.5 h-2.5 rounded-full shrink-0"
                style={{ backgroundColor: isSelected ? '#FFFFFF' : '#F97415' }}
              />
            </button>
          );
        })}
      </div>

      {/* Visual SVG Stage + Live Telemetry Panel */}
      <div className="mt-6 grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
        <div className="lg:col-span-6 rounded-xl border border-[#333333] p-4 flex flex-col justify-between" style={{ backgroundColor: '#171717' }}>
          <VehicleDiagram
            kind="bike"
            active={activeHotspot.id}
            onSelect={setActiveHotspotId}
          />
          <div className="mt-3 pt-3 border-t border-[#333333] flex items-center justify-between text-xs" style={{ color: '#B3B3B3' }}>
            <span>Active Zone: <strong className="text-white uppercase">{activeHotspot.id}</strong></span>
            <span style={{ color: '#F97415' }}>HSR Layout 5-10 km Mobile Unit</span>
          </div>
        </div>

        <div
          id="inspection-hotspot-panel"
          className="lg:col-span-6 rounded-xl border border-[#333333] p-6 flex flex-col justify-between"
          style={{ backgroundColor: '#171717' }}
        >
          <div>
            <span className="text-xs font-bold uppercase tracking-wider" style={{ color: '#F97415' }}>
              {activeHotspot.systemBadge}
            </span>
            <h3 className="font-heading font-bold text-xl text-white mt-1">
              {activeHotspot.title}
            </h3>
            <p className="text-sm mt-2 leading-relaxed" style={{ color: '#B3B3B3' }}>
              {activeHotspot.summary}
            </p>
            <ul className="mt-4 space-y-2 text-xs" style={{ color: '#E6E6E6' }}>
              {activeHotspot.checks.map((chk) => (
                <li key={chk} className="flex items-center gap-2">
                  <span style={{ color: '#EE452B' }}>✓</span>
                  <span>{chk}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="mt-5 pt-4 border-t border-[#333333] flex flex-wrap items-center justify-between gap-3">
            <span className="text-xs" style={{ color: '#B3B3B3' }}>
              Scope: <strong className="text-white">{activeHotspot.vehicleScope}</strong>
            </span>
            <a
              href={`https://wa.me/919886919869?text=${encodeURIComponent(`Hi Mr Red OSB, I want a Free Doorstep Inspection for: ${activeHotspot.title}`)}`}
              target="_blank"
              rel="noopener noreferrer"
              className="px-4 py-2 rounded-lg text-xs font-bold text-white"
              style={{ backgroundColor: '#EE452B' }}
            >
              WhatsApp {activeHotspot.id.toUpperCase()} Desk →
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
