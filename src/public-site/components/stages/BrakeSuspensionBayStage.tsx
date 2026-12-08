import React from 'react';
import { SITE_MANIFEST } from '../../config/siteManifest';

interface BrakeSuspensionBayStageProps {
  selectedVehicle: string;
  selectedCorridor: string;
  selectedIssue: string;
}

export function BrakeSuspensionBayStage({
  selectedVehicle,
  selectedCorridor,
  selectedIssue,
}: BrakeSuspensionBayStageProps) {
  return (
    <div
      data-svg-stage="brake-suspension-bay"
      data-ui-chrome="true"
      className="rounded-2xl border border-[#333333] p-6 sm:p-8"
      style={{
        background: 'linear-gradient(145deg, #1F1F1F 0%, #141414 100%)',
        boxShadow: '0 20px 50px rgba(0, 0, 0, 0.45)',
      }}
    >
      <div className="flex flex-wrap items-center justify-between gap-3 pb-5 border-b border-[#333333]">
        <div>
          <span
            className="inline-block px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider"
            style={{ backgroundColor: 'rgba(238, 69, 43, 0.16)', color: '#EE452B' }}
          >
            Live Mechanical &amp; Hydraulic Service Bay Preview
          </span>
          <h2 className="font-heading font-bold text-xl sm:text-2xl text-white mt-2">
            Equipped Mobile Bay for {selectedVehicle} in {selectedCorridor}
          </h2>
        </div>
        <span className="text-xs font-semibold" style={{ color: '#F97415' }}>
          {SITE_MANIFEST.stats.responseTime} Avg Dispatch • Free Doorstep Inspection
        </span>
      </div>

      <div className="mt-6 grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
        <div className="lg:col-span-6 rounded-xl border border-[#333333] p-4" style={{ backgroundColor: '#171717' }}>
          <img
            src="/assets/brake-suspension-bay.svg"
            alt="Brake, Suspension & Mechanical Service Bay Schematic"
            width={640}
            height={360}
            className="w-full h-auto rounded-lg object-contain"
            style={{ maxHeight: '220px' }}
          />
        </div>
        <div className="lg:col-span-6 rounded-xl border border-[#333333] p-5 space-y-3" style={{ backgroundColor: '#171717' }}>
          <div className="text-xs font-bold uppercase tracking-wider" style={{ color: '#F97415' }}>
            Active Van Loadout Telemetry
          </div>
          <div className="text-base font-heading font-bold text-white">
            Task: {selectedIssue}
          </div>
          <p className="text-xs leading-relaxed" style={{ color: '#B3B3B3' }}>
            Your assigned mechanic unit from Near HSR Layout (560102) carries hydraulic jacks, torque wrenches, OEM brake pads, clutch cables, synthetic oil, and digital diagnostic tools tailored for {selectedVehicle}.
          </p>
          <div className="pt-2 border-t border-[#333333] flex items-center justify-between text-xs" style={{ color: '#E6E6E6' }}>
            <span>Corridor: <strong>{selectedCorridor}</strong></span>
            <span style={{ color: '#EE452B' }}>Zero Prepayment Required</span>
          </div>
        </div>
      </div>
    </div>
  );
}
