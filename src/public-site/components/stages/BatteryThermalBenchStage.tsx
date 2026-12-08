import React from 'react';
import { SITE_MANIFEST } from '../../config/siteManifest';

interface BatteryThermalBenchStageProps {
  activeFaqId: string;
  onSelectFaq: (id: string) => void;
}

export function BatteryThermalBenchStage({
  activeFaqId,
  onSelectFaq,
}: BatteryThermalBenchStageProps) {
  const activeFaq =
    SITE_MANIFEST.faqs.find((f) => f.id === activeFaqId) || SITE_MANIFEST.faqs[0];

  return (
    <div
      data-svg-stage="battery-thermal-bench"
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
            style={{ backgroundColor: 'rgba(249, 116, 21, 0.16)', color: '#F97415' }}
          >
            Interactive Battery, Thermal &amp; Dispatch Helpdesk Bench
          </span>
          <h2 className="font-heading font-bold text-xl sm:text-2xl text-white mt-2">
            Select Any Technical Question to Sync the Diagnostic Bench
          </h2>
        </div>
        <span className="text-xs font-semibold" style={{ color: '#EE452B' }}>
          Free Doorstep Inspection • {SITE_MANIFEST.stats.responseTime} Avg Response
        </span>
      </div>

      <div className="mt-6 grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
        <div className="lg:col-span-6 rounded-xl border border-[#333333] p-4 flex flex-col justify-between" style={{ backgroundColor: '#171717' }}>
          <img
            src="/assets/battery-thermal-bench.svg"
            alt="Battery, Thermal & Electrical Diagnostic Bench"
            width={640}
            height={360}
            className="w-full h-auto rounded-lg object-contain"
            style={{ maxHeight: '230px' }}
          />
          <div className="mt-3 pt-3 border-t border-[#333333] flex items-center justify-between text-xs" style={{ color: '#B3B3B3' }}>
            <span>Synced Topic: <strong className="text-white">{activeFaq.category}</strong></span>
            <span style={{ color: '#F97415' }}>HSR Layout 560102 Helpdesk</span>
          </div>
        </div>

        <div
          id="faq-bench-panel"
          className="lg:col-span-6 rounded-xl border border-[#333333] p-6 flex flex-col justify-between"
          style={{ backgroundColor: '#171717' }}
        >
          <div>
            <span className="text-xs font-bold uppercase tracking-wider" style={{ color: '#F97415' }}>
              Active Helpdesk Brief • {activeFaq.category}
            </span>
            <h3 className="font-heading font-bold text-lg text-white mt-1">
              {activeFaq.question}
            </h3>
            <p className="text-sm mt-2 leading-relaxed" style={{ color: '#B3B3B3' }}>
              {activeFaq.answer}
            </p>
          </div>

          <div className="mt-5 pt-4 border-t border-[#333333]">
            <div className="text-xs font-semibold mb-2" style={{ color: '#B3B3B3' }}>
              Quick-Switch Bench Topics:
            </div>
            <div className="flex flex-wrap gap-2">
              {SITE_MANIFEST.faqs.map((f, idx) => (
                <button
                  key={f.id}
                  type="button"
                  data-controls="faq-bench-panel"
                  data-mutates-state="true"
                  onClick={() => onSelectFaq(f.id)}
                  className="px-3 py-1.5 rounded-lg text-xs font-bold border transition-all"
                  style={{
                    backgroundColor: activeFaq.id === f.id ? '#EE452B' : '#1F1F1F',
                    borderColor: activeFaq.id === f.id ? '#EE452B' : '#333333',
                    color: '#FFFFFF',
                  }}
                >
                  Q{idx + 1}: {f.category}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
