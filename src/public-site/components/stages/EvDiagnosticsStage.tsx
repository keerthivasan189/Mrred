import React, { useState } from 'react';
import { VehicleDiagram } from '../VehicleDiagram';

interface EvHotspot {
  id: 'bldc-motor' | 'controller' | 'battery-pack' | 'charger-port';
  label: string;
  badge: string;
  title: string;
  summary: string;
  checks: string[];
  brands: string;
}

const EV_HOTSPOTS: EvHotspot[] = [
  {
    id: 'bldc-motor',
    label: '01 • BLDC Motor',
    badge: 'TRACTION MOTOR BAY',
    title: 'BLDC Phase-Wire, Hall Sensor & Belt Drive',
    summary:
      'Fixes sudden motor judder, throttle dead-spots, and belt tension noise on electric scooters at your doorstep.',
    checks: [
      '3-phase stator insulation test',
      'Hall-effect rotor sensor check',
      'Belt tension & wheel bearing alignment',
    ],
    brands: 'Ola S1, Ather 450X, TVS iQube, Chetak, Vida',
  },
  {
    id: 'controller',
    label: '02 • Controller & Throttle',
    badge: 'POWER ELECTRONICS BAY',
    title: 'Controller, Brake Cutoff & Side-Stand Sensor',
    summary:
      'Resolves Park-mode lockouts caused by corroded brake-lever micro-switches or side-stand magnetic reed sensors.',
    checks: [
      'Ride-by-wire throttle voltage sweep',
      'Brake cutoff micro-switch swap',
      'Side-stand sensor & DC-DC 12V check',
    ],
    brands: 'Ola Electric, Ather, TVS iQube, Chetak, Vida',
  },
  {
    id: 'battery-pack',
    label: '03 • Battery & BMS',
    badge: 'BMS TELEMETRY BAY',
    title: 'BMS Cell Balance, Thermal & 12V Aux Boost',
    summary:
      'Non-invasive Lithium-Ion state-of-health readout, deep-discharge wake-up, and 12V auxiliary battery boost.',
    checks: [
      'BMS cell-group voltage readout',
      '12V auxiliary battery dashboard boost',
      'High-voltage main contactor & IP67 check',
    ],
    brands: 'Ather 450X, Ola S1, TVS iQube, Bajaj Chetak',
  },
  {
    id: 'charger-port',
    label: '04 • Charging Port',
    badge: 'CHARGER & LOCK BAY',
    title: 'Charging Pin Cleaning, Lock Release & Fuse',
    summary:
      'Releases stuck charging guns, cleans oxidized pilot pins, and tests portable home chargers without towing.',
    checks: [
      'Charging inlet pin contact cleaning',
      'Stuck charging gun lock release',
      'Portable charger output & fuse test',
    ],
    brands: 'All Electric Two-Wheelers in Bangalore',
  },
];

export function EvDiagnosticsStage() {
  const [activeId, setActiveId] = useState<EvHotspot['id']>('bldc-motor');
  const activeSpot = EV_HOTSPOTS.find((h) => h.id === activeId) || EV_HOTSPOTS[0];

  return (
    <div
      data-svg-stage="ev-diagnostics"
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
            style={{ backgroundColor: 'rgba(249, 116, 21, 0.16)', color: '#F97415' }}
          >
            4-Zone EV Diagnostic Stage
          </span>
          <h2 className="font-heading font-bold text-lg sm:text-xl text-white mt-1.5">
            Select an EV Subsystem
          </h2>
        </div>
        <span className="text-xs font-semibold" style={{ color: '#EE452B' }}>
          Zero Towing • Free Doorstep EV Inspection
        </span>
      </div>

      {/* 4 Clickable [data-hotspot] Nodes (Proof-B R2_P3: count == 4) */}
      <div
        className="mt-5 grid grid-cols-2 lg:grid-cols-4 gap-3"
        role="tablist"
        aria-label="EV Diagnostic Hotspots"
      >
        {EV_HOTSPOTS.map((spot) => {
          const isSelected = spot.id === activeSpot.id;
          return (
            <button
              key={spot.id}
              type="button"
              role="tab"
              aria-selected={isSelected}
              data-hotspot={spot.id}
              data-controls="ev-hotspot-panel"
              data-mutates-state="true"
              onMouseEnter={() => setActiveId(spot.id)}
              onClick={() => setActiveId(spot.id)}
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

      {/* EV SVG Schematic + Live Subsystem Readout */}
      <div className="mt-6 grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
        <div className="lg:col-span-6 rounded-xl border border-[#333333] p-4 flex flex-col justify-between" style={{ backgroundColor: '#171717' }}>
          <VehicleDiagram
            kind="ev"
            active={activeSpot.id}
            onSelect={setActiveId}
          />
          <div className="mt-3 pt-3 border-t border-[#333333] flex items-center justify-between text-xs" style={{ color: '#B3B3B3' }}>
            <span>Selected Node: <strong className="text-white uppercase">{activeSpot.id}</strong></span>
            <span style={{ color: '#F97415' }}>Isolated HV Safety Protocol</span>
          </div>
        </div>

        <div
          id="ev-hotspot-panel"
          className="lg:col-span-6 rounded-xl border border-[#333333] p-6 flex flex-col justify-between"
          style={{ backgroundColor: '#171717' }}
        >
          <div>
            <span className="text-xs font-bold uppercase tracking-wider" style={{ color: '#F97415' }}>
              {activeSpot.badge}
            </span>
            <h3 className="font-heading font-bold text-xl text-white mt-1">
              {activeSpot.title}
            </h3>
            <p className="text-sm mt-2 leading-relaxed" style={{ color: '#B3B3B3' }}>
              {activeSpot.summary}
            </p>
            <ul className="mt-4 space-y-2 text-xs" style={{ color: '#E6E6E6' }}>
              {activeSpot.checks.map((chk) => (
                <li key={chk} className="flex items-center gap-2">
                  <span style={{ color: '#EE452B' }}>●</span>
                  <span>{chk}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="mt-5 pt-4 border-t border-[#333333] flex flex-wrap items-center justify-between gap-3">
            <span className="text-xs" style={{ color: '#B3B3B3' }}>
              Supported: <strong className="text-white">{activeSpot.brands}</strong>
            </span>
            <a
              href={`/portal/dashboard/book?${new URLSearchParams({ vehicle: 'ev', service: activeSpot.title })}`}
              className="px-4 py-2 rounded-lg text-xs font-bold text-white"
              style={{ backgroundColor: '#EE452B' }}
            >
              Request EV service online →
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
