import React, { useState } from 'react';
import '../original-harvested.css';
import { SITE_MANIFEST } from '../config/siteManifest';

export function FaqPage() {
  const [faqFilter, setFaqFilter] = useState<'All' | 'Dispatch & Areas' | 'Inspection & EV'>('All');
  const [openFaqId, setOpenFaqId] = useState<string>('faq-1');

  const filteredFaqs =
    faqFilter === 'All'
      ? SITE_MANIFEST.faqs
      : SITE_MANIFEST.faqs.filter((f) => f.category === faqFilter);

  return (
    /* PROOF-B R2_P7: [data-page-module='FaqPage'] count == 1 */
    <div data-page-module="FaqPage" data-harvested-styles="true">
      <section
        id="hero"
        data-section="hero"
        className="py-10 border-b border-[#333333]"
        style={{ backgroundColor: '#171717', minHeight: '280px' }}
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-6">
          <div>
            <span className="text-xs font-bold uppercase tracking-wider" style={{ color: '#EE452B' }}>
              Bangalore Roadside &amp; Doorstep Helpdesk • Near HSR Layout
            </span>
            <h1
              className="font-heading font-extrabold text-white mt-2 leading-tight"
              style={{ fontSize: 'clamp(2rem, 3.6vw, 3rem)' }}
            >
              Frequently Asked Questions
            </h1>
            <p className="mt-3 text-base leading-relaxed max-w-3xl" style={{ color: '#B3B3B3' }}>
              Everything you need to know about our 30 min average dispatch time, Free Doorstep Inspection policy, supported electric two-wheeler brands, and emergency night breakdown support across Bangalore.
            </p>
          </div>
        </div>
      </section>

      <section
        id="faq"
        data-section="faq-accordion"
        className="py-10"
        style={{ backgroundColor: '#1F1F1F', minHeight: '380px' }}
      >
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-center justify-between gap-4 mb-8">
            <div>
              <h2 className="font-heading font-bold text-2xl text-white">
                Filter Helpdesk Topics
              </h2>
              <p className="text-sm mt-1" style={{ color: '#B3B3B3' }}>
                Tap a question to see the answer.
              </p>
            </div>
            <div className="flex flex-wrap gap-2">
              {(['All', 'Dispatch & Areas', 'Inspection & EV'] as const).map((cat) => (
                <button
                  key={cat}
                  type="button"
                  data-controls="faq-list"
                  onClick={() => setFaqFilter(cat)}
                  className="px-4 py-2 rounded-xl text-xs font-bold border transition-all"
                  style={{
                    backgroundColor: faqFilter === cat ? '#EE452B' : '#171717',
                    borderColor: faqFilter === cat ? '#EE452B' : '#333333',
                    color: '#FFFFFF',
                  }}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          <div id="faq-list" className="space-y-4">
            {filteredFaqs.map((f) => {
              const isOpen = openFaqId === f.id;
              return (
                <div
                  key={f.id}
                  className="glass-card-hover p-5 rounded-2xl border border-[#333333]"
                >
                  <button
                    type="button"
                    data-controls="faq-list"
                    onClick={() => setOpenFaqId(isOpen ? '' : f.id)}
                    className="w-full text-left flex items-center justify-between gap-4"
                  >
                    <div>
                      <span className="text-xs font-bold uppercase" style={{ color: '#F97415' }}>
                        {f.category}
                      </span>
                      <h3 className="font-heading font-bold text-lg text-white mt-0.5">
                        {f.question}
                      </h3>
                    </div>
                    <span className="text-sm font-bold text-[#EE452B] shrink-0">
                      {isOpen ? '−' : '+'}
                    </span>
                  </button>
                  {isOpen && (
                    <p className="text-sm mt-3 pt-3 border-t border-[#333333] leading-relaxed" style={{ color: '#B3B3B3' }}>
                      {f.answer}
                    </p>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
}
