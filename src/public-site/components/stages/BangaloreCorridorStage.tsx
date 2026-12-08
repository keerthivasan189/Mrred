import React, { useState } from 'react';
import { SITE_MANIFEST } from '../../config/siteManifest';

export function BangaloreCorridorStage() {
  const [selectedCorridorId, setSelectedCorridorId] = useState<string>(
    SITE_MANIFEST.corridors[0].id
  );
  const activeCorridor =
    SITE_MANIFEST.corridors.find((c) => c.id === selectedCorridorId) ||
    SITE_MANIFEST.corridors[0];

  return (
    <div
      data-svg-stage="bangalore-corridor"
      data-clean-svg-card="true"
      data-ui-chrome="true"
      className="rounded-2xl border border-[#333333] p-6 sm:p-8"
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
            HSR Layout Hub (560102) • 10 Corridors
          </span>
          <h2 className="font-heading font-bold text-lg sm:text-xl text-white mt-1.5">
            Select a Locality Pin
          </h2>
        </div>
        <span className="text-xs font-semibold" style={{ color: '#F97415' }}>
          5-10 km Radius • {SITE_MANIFEST.stats.locations} Locations
        </span>
      </div>

      {/* 10 Interactive Corridor Pins (Proof-B R2_P5 requires "HSR Layout" inside [data-svg-stage="bangalore-corridor"]) */}
      <div
        className="mt-5 grid grid-cols-2 sm:grid-cols-5 gap-2.5"
        role="tablist"
        aria-label="Bangalore Dispatch Corridor Pins"
      >
        {SITE_MANIFEST.corridors.map((corridor) => {
          const isSelected = corridor.id === activeCorridor.id;
          return (
            <button
              key={corridor.id}
              type="button"
              role="tab"
              aria-selected={isSelected}
              data-corridor-pin={corridor.id}
              data-controls="corridor-stage-panel"
              data-mutates-state="true"
              onClick={() => setSelectedCorridorId(corridor.id)}
              className="p-2.5 rounded-xl border text-left transition-all flex items-center justify-between gap-1.5"
              style={{
                backgroundColor: isSelected ? '#EE452B' : '#171717',
                borderColor: isSelected ? '#EE452B' : '#333333',
                color: '#FFFFFF',
                boxShadow: isSelected ? '0 6px 18px rgba(238, 69, 43, 0.35)' : 'none',
              }}
            >
              <span className="text-xs font-bold truncate">{corridor.name}</span>
              <span
                className="w-2 h-2 rounded-full shrink-0"
                style={{ backgroundColor: isSelected ? '#FFFFFF' : '#F97415' }}
              />
            </button>
          );
        })}
      </div>

      {/* Corridor SVG Radar + Selected Corridor Telemetry Panel */}
      <div className="mt-6 grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
        <div className="lg:col-span-6 rounded-xl border border-[#333333] p-4 flex flex-col justify-between" style={{ backgroundColor: '#171717' }}>
          <img
            src="/assets/bangalore-corridor-map.svg"
            alt="Bangalore HSR Layout Hub & 10 Dispatch Corridors Map"
            width={640}
            height={360}
            className="w-full h-auto rounded-lg object-contain"
            style={{ maxHeight: '240px' }}
          />
          <div className="mt-3 pt-3 border-t border-[#333333] flex items-center justify-between text-xs" style={{ color: '#B3B3B3' }}>
            <span>Primary Hub: <strong className="text-white">HSR Layout (560102)</strong></span>
            <span style={{ color: '#F97415' }}>Selected: {activeCorridor.name}</span>
          </div>
        </div>

        <div
          id="corridor-stage-panel"
          className="lg:col-span-6 rounded-xl border border-[#333333] p-6 flex flex-col justify-between"
          style={{ backgroundColor: '#171717' }}
        >
          <div>
            <span className="text-xs font-bold uppercase tracking-wider" style={{ color: '#F97415' }}>
              {activeCorridor.zone} • {SITE_MANIFEST.contact.hoursBadge} Mobile Unit
            </span>
            <h3 className="font-heading font-bold text-2xl text-white mt-1">
              {activeCorridor.name} Doorstep &amp; Roadside Desk
            </h3>
            <p className="text-sm mt-2 leading-relaxed" style={{ color: '#B3B3B3' }}>
              Key Landmarks Covered: <strong className="text-white">{activeCorridor.landmarks}</strong>
            </p>
            <div className="mt-4 p-4 rounded-xl border border-[#333333] space-y-1.5 text-xs" style={{ backgroundColor: '#1F1F1F', color: '#E6E6E6' }}>
              <div>• Dispatch Coverage: <strong>{activeCorridor.dispatchNote}</strong></div>
              <div>• Command Origin: <strong>Near HSR Layout, Bangalore 560102</strong></div>
              <div>• Inspection Policy: <strong>Free Doorstep Inspection before repair</strong></div>
            </div>
          </div>

          <div className="mt-5 pt-4 border-t border-[#333333] flex flex-wrap items-center justify-between gap-3">
            <a
              href={`tel:${SITE_MANIFEST.contact.phoneRaw}`}
              className="text-xs font-bold text-white"
            >
              Call {SITE_MANIFEST.contact.phoneDisplay}
            </a>
            <a
              href={`https://wa.me/919886919869?text=${encodeURIComponent(`Hi Mr Red OSB, I need a doorstep mechanic in ${activeCorridor.name}, Bangalore.`)}`}
              target="_blank"
              rel="noopener noreferrer"
              className="px-4 py-2 rounded-lg text-xs font-bold text-white"
              style={{ backgroundColor: '#EE452B' }}
            >
              Dispatch to {activeCorridor.name} →
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
