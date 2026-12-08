import React, { useState } from 'react';
import { SITE_MANIFEST } from '../../config/siteManifest';

interface DispatchStepNode {
  id: 'call' | 'dispatch' | 'inspect' | 'repair';
  stepLabel: string;
  badge: string;
  title: string;
  summary: string;
  actions: string[];
  slaNote: string;
}

const DISPATCH_STEPS: DispatchStepNode[] = [
  {
    id: 'call',
    stepLabel: 'Node 01 • Call / WhatsApp Pin',
    badge: 'STAGE 1 — INSTANT DISPATCH DESK',
    title: 'Share Your Vehicle Symptom & Live Location Pin',
    summary:
      'Call +91 98869 19869 or send a WhatsApp message with your bike, scooter, or car make, symptom, and live location pin across HSR Layout, Sarjapur Road, Koramangala, or any of our 50+ Bangalore locations.',
    actions: [
      'Direct phone & WhatsApp desk — zero app download required',
      'Instant triage for dead battery, flat tyre, clutch cable or oil service',
      'Live GPS pin matching with nearest mobile mechanic unit',
    ],
    slaNote: 'Immediate Desk Confirmation',
  },
  {
    id: 'dispatch',
    stepLabel: 'Node 02 • 30 Min Van Dispatch',
    badge: 'STAGE 2 — HYPER-LOCAL ROUTING',
    title: '30 min Avg Mechanic Dispatch from HSR Layout Hub',
    summary:
      'A fully equipped technician from our 500+ mechanics network is dispatched from our HSR Layout (560102) or Sarjapur Road hub with tools, spare cables, filters, booster packs, and OBD scanners.',
    actions: [
      '30 min average arrival within our 5-10 km HSR Layout radius',
      'Direct phone coordination with your assigned mechanic',
      'Equipped for basement parking bays & roadside breakdowns',
    ],
    slaNote: '30 min Avg Response SLA',
  },
  {
    id: 'inspect',
    stepLabel: 'Node 03 • Free Inspection',
    badge: 'STAGE 3 — TRANSPARENT DIAGNOSTICS',
    title: 'Free Doorstep Inspection & Instant WhatsApp Estimate',
    summary:
      'Before turning a single wrench for repair, our technician performs a multi-point physical and digital checkup at your doorstep and shares a clear itemized estimate.',
    actions: [
      'Free Doorstep Inspection before any repair work begins',
      'Clear breakdown of required OEM spares and labour scope',
      'Zero hidden charges — you approve the scope first',
    ],
    slaNote: 'Free Doorstep Inspection Included',
  },
  {
    id: 'repair',
    stepLabel: 'Node 04 • On-Spot Repair',
    badge: 'STAGE 4 — VERIFIED HANDOVER',
    title: 'On-Spot Doorstep Repair & Live Road-Test Handover',
    summary:
      'Once approved, your mechanic completes the service or breakdown recovery right in front of you, verifies all safety parameters, and hands back your vehicle ready for the road.',
    actions: [
      'Complete repair right in your home/office bay or roadside spot',
      'Old replaced parts shown for 100% transparency',
      'Joint ignition, braking & electrical test before sign-off',
    ],
    slaNote: '99% Customer Satisfaction across 10K+ Vehicles',
  },
];

export function DoorstepDispatchStage() {
  const [activeNodeId, setActiveNodeId] = useState<DispatchStepNode['id']>('call');
  const activeStep =
    DISPATCH_STEPS.find((s) => s.id === activeNodeId) || DISPATCH_STEPS[0];

  return (
    <div
      data-svg-stage="doorstep-dispatch"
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
            Interactive 4-Stage Doorstep Dispatch Telemetry
          </span>
          <h2 className="font-heading font-bold text-xl sm:text-2xl text-white mt-2">
            Click Any Dispatch Node to Trace How Our Mobile Mechanics Operate
          </h2>
        </div>
        <span className="text-xs font-semibold" style={{ color: '#F97415' }}>
          {SITE_MANIFEST.stats.responseTime} Avg Response • {SITE_MANIFEST.stats.mechanics} Mechanics
        </span>
      </div>

      {/* 4 Clickable [data-step-node] Buttons (Proof-B R2_P4: count == 4) */}
      <div
        className="mt-5 grid grid-cols-2 lg:grid-cols-4 gap-3"
        role="tablist"
        aria-label="Doorstep Dispatch Step Nodes"
      >
        {DISPATCH_STEPS.map((step) => {
          const isSelected = step.id === activeStep.id;
          return (
            <button
              key={step.id}
              type="button"
              role="tab"
              aria-selected={isSelected}
              data-step-node={step.id}
              data-controls="dispatch-step-panel"
              data-mutates-state="true"
              onClick={() => setActiveNodeId(step.id)}
              className="p-3.5 rounded-xl border text-left transition-all flex items-center justify-between gap-2"
              style={{
                backgroundColor: isSelected ? '#EE452B' : '#171717',
                borderColor: isSelected ? '#EE452B' : '#333333',
                color: '#FFFFFF',
                boxShadow: isSelected ? '0 8px 24px rgba(238, 69, 43, 0.35)' : 'none',
              }}
            >
              <span className="text-xs font-bold">{step.stepLabel}</span>
              <span
                className="w-2.5 h-2.5 rounded-full shrink-0"
                style={{ backgroundColor: isSelected ? '#FFFFFF' : '#F97415' }}
              />
            </button>
          );
        })}
      </div>

      {/* Dispatch Van SVG Stage + Selected Step Detail Panel */}
      <div className="mt-6 grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
        <div className="lg:col-span-6 rounded-xl border border-[#333333] p-4 flex flex-col justify-between" style={{ backgroundColor: '#171717' }}>
          <img
            src="/assets/doorstep-dispatch-van.svg"
            alt="Mr Red OSB Doorstep Mechanic Dispatch Van Workflow"
            width={640}
            height={360}
            className="w-full h-auto rounded-lg object-contain"
            style={{ maxHeight: '240px' }}
          />
          <div className="mt-3 pt-3 border-t border-[#333333] flex items-center justify-between text-xs" style={{ color: '#B3B3B3' }}>
            <span>Active Node: <strong className="text-white uppercase">{activeStep.id}</strong></span>
            <span style={{ color: '#F97415' }}>{activeStep.slaNote}</span>
          </div>
        </div>

        <div
          id="dispatch-step-panel"
          className="lg:col-span-6 rounded-xl border border-[#333333] p-6 flex flex-col justify-between"
          style={{ backgroundColor: '#171717' }}
        >
          <div>
            <span className="text-xs font-bold uppercase tracking-wider" style={{ color: '#F97415' }}>
              {activeStep.badge}
            </span>
            <h3 className="font-heading font-bold text-xl text-white mt-1">
              {activeStep.title}
            </h3>
            <p className="text-sm mt-2 leading-relaxed" style={{ color: '#B3B3B3' }}>
              {activeStep.summary}
            </p>
            <ul className="mt-4 space-y-2 text-xs" style={{ color: '#E6E6E6' }}>
              {activeStep.actions.map((act) => (
                <li key={act} className="flex items-center gap-2">
                  <span style={{ color: '#EE452B' }}>✓</span>
                  <span>{act}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="mt-5 pt-4 border-t border-[#333333] flex flex-wrap items-center justify-between gap-3">
            <span className="text-xs font-semibold text-white">
              {activeStep.slaNote}
            </span>
            <a
              href={SITE_MANIFEST.contact.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="px-4 py-2 rounded-lg text-xs font-bold text-white"
              style={{ backgroundColor: '#EE452B' }}
            >
              Start Dispatch on WhatsApp →
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
