import React, { useState } from 'react';
import '../original-harvested.css';
import { SITE_MANIFEST } from '../config/siteManifest';
import { DoorstepDispatchStage } from '../components/stages/DoorstepDispatchStage';

export function HowItWorksPage() {
  const [workflowFilter, setWorkflowFilter] = useState<'All Steps' | 'Emergency Roadside' | 'Scheduled Doorstep'>('All Steps');

  return (
    <div data-page-module="HowItWorksPage" data-harvested-styles="true">
      <section
        id="hero"
        data-section="hero"
        className="py-10 border-b border-[#333333]"
        style={{ backgroundColor: '#171717', minHeight: '300px' }}
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-6">
          <div>
            <span className="text-xs font-bold uppercase tracking-wider" style={{ color: '#F97415' }}>
              Inspection-First Dispatch Protocol • Near HSR Layout (560102)
            </span>
            <h1
              className="font-heading font-extrabold text-white mt-2 leading-tight"
              style={{ fontSize: 'clamp(2rem, 3.6vw, 3rem)' }}
            >
              How Our Doorstep Mechanic Service Works
            </h1>
            <p className="mt-3 text-base leading-relaxed max-w-3xl" style={{ color: '#B3B3B3' }}>
              From the moment you share your location pin on WhatsApp or call +91 98869 19869, our HSR Layout command desk assigns a specialist from our 500+ mechanics network for a 30 min average arrival and a Free Doorstep Inspection before any repair work begins.
            </p>
          </div>

          {/* PROOF-B R2_P4: [data-svg-stage='doorstep-dispatch'] [data-step-node] count == 4 */}
          <DoorstepDispatchStage />
        </div>
      </section>

      <section
        id="how-it-works"
        data-section="about"
        className="py-10"
        style={{ backgroundColor: '#1F1F1F', minHeight: '360px' }}
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-8">
            <div>
              <h2 className="font-heading font-bold text-2xl text-white">
                Compare Emergency Roadside vs Scheduled Doorstep Protocols
              </h2>
              <p className="text-sm mt-1" style={{ color: '#B3B3B3' }}>
                Filter the operational stages by service mode to inspect our field standards.
              </p>
            </div>
            <div className="flex flex-wrap gap-2">
              {(['All Steps', 'Emergency Roadside', 'Scheduled Doorstep'] as const).map((wf) => (
                <button
                  key={wf}
                  type="button"
                  data-controls="how-it-works-page-grid"
                  onClick={() => setWorkflowFilter(wf)}
                  className="px-4 py-2 rounded-xl text-xs font-bold border transition-all"
                  style={{
                    backgroundColor: workflowFilter === wf ? '#EE452B' : '#171717',
                    borderColor: workflowFilter === wf ? '#EE452B' : '#333333',
                    color: '#FFFFFF',
                  }}
                >
                  {wf}
                </button>
              ))}
            </div>
          </div>

          <div id="how-it-works-page-grid" className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {(workflowFilter === 'All Steps' || workflowFilter === 'Emergency Roadside') && (
              <div className="glass-card-hover p-6 rounded-2xl">
                <span
                  data-index="true"
                  className="inline-block px-3 py-1 rounded-full text-xs font-bold"
                  style={{ backgroundColor: 'rgba(238, 69, 43, 0.2)', color: '#EE452B' }}
                >
                  Protocol 01 • Emergency Triage
                </span>
                <h3 className="font-heading font-bold text-lg text-white mt-3">
                  Direct Helpline &amp; Live GPS Pin Matching
                </h3>
                <p className="text-sm mt-2 leading-relaxed" style={{ color: '#B3B3B3' }}>
                  When you are stranded with a snapped cable, flat tubeless tyre, or dead battery on Outer Ring Road, HSR Layout, or Sarjapur Road, our dispatchers match your pin with the closest mobile van immediately.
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
                  Protocol 02 • Free Inspection First
                </span>
                <h3 className="font-heading font-bold text-lg text-white mt-3">
                  On-Spot Fault Isolation &amp; Itemized Scope
                </h3>
                <p className="text-sm mt-2 leading-relaxed" style={{ color: '#B3B3B3' }}>
                  Our mechanic performs a Free Doorstep Inspection at your home, office parking bay, or roadside location and shares an Instant WhatsApp Estimate detailing spares and labour before starting work.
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
                  Protocol 03 • Verified Completion
                </span>
                <h3 className="font-heading font-bold text-lg text-white mt-3">
                  OEM-Grade Spares &amp; Joint Road Test
                </h3>
                <p className="text-sm mt-2 leading-relaxed" style={{ color: '#B3B3B3' }}>
                  Every periodic oil service, brake overhaul, or EV diagnostic concludes with a live ignition, braking, and voltage verification alongside the vehicle owner — backed by 99% customer satisfaction across 10K+ vehicles serviced.
                </p>
              </div>
            )}
          </div>

          <div className="mt-8 p-6 rounded-2xl border border-[#333333] flex flex-wrap items-center justify-between gap-4" style={{ backgroundColor: '#171717' }}>
            <div>
              <div className="font-heading font-bold text-lg text-white">
                Ready for a Free Doorstep Inspection in Bangalore?
              </div>
              <div className="text-xs mt-1" style={{ color: '#B3B3B3' }}>
                Call {SITE_MANIFEST.contact.phoneDisplay} or send your vehicle symptom on WhatsApp.
              </div>
            </div>
            <div className="flex flex-wrap gap-3">
              <a
                href={`tel:${SITE_MANIFEST.contact.phoneRaw}`}
                className="px-4 py-2.5 rounded-xl text-xs font-bold text-white"
                style={{ backgroundColor: '#EE452B' }}
              >
                Call {SITE_MANIFEST.contact.phoneDisplay}
              </a>
              <a
                href={SITE_MANIFEST.contact.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="px-4 py-2.5 rounded-xl text-xs font-bold border border-[#333333] text-white"
                style={{ backgroundColor: '#1F1F1F' }}
              >
                WhatsApp Dispatch Desk
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
