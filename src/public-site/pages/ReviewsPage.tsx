import React, { useState } from 'react';
import '../original-harvested.css';
import { SITE_MANIFEST } from '../config/siteManifest';
import { ReviewRouteRibbonStage } from '../components/stages/ReviewRouteRibbonStage';

export function ReviewsPage() {
  const [reviewFilter, setReviewFilter] = useState<'All' | 'Four-Wheeler Owners' | 'Two-Wheeler Owners'>('All');

  const filteredQuotes =
    reviewFilter === 'All'
      ? SITE_MANIFEST.verbatimQuotes
      : SITE_MANIFEST.verbatimQuotes.filter((q) => q.vehicleCategory === reviewFilter);

  return (
    <div data-page-module="ReviewsPage" data-harvested-styles="true">
      <section
        id="hero"
        data-section="hero"
        className="py-10 border-b border-[#333333]"
        style={{ backgroundColor: '#171717', minHeight: '280px' }}
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-6">
          <div>
            <span className="text-xs font-bold uppercase tracking-wider" style={{ color: '#F97415' }}>
              Verified Service Logs • {SITE_MANIFEST.stats.satisfaction} Customer Satisfaction
            </span>
            <h1
              className="font-heading font-extrabold text-white mt-2 leading-tight"
              style={{ fontSize: 'clamp(2rem, 3.6vw, 3rem)' }}
            >
              What Bangalore Riders &amp; Drivers Say
            </h1>
            <p className="mt-3 text-base leading-relaxed max-w-3xl" style={{ color: '#B3B3B3' }}>
              Read verified testimonials from two-wheeler commuters, car owners, and fleet managers served by our 500+ mechanics network across HSR Layout, Sarjapur Road, Koramangala, and Electronic City.
            </p>
          </div>

          <ReviewRouteRibbonStage />
        </div>
      </section>

      <section
        id="reviews"
        data-section="quotes"
        className="py-10"
        style={{ backgroundColor: '#1F1F1F', minHeight: '360px' }}
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-center justify-between gap-4 mb-8">
            <div>
              <h2 className="font-heading font-bold text-2xl text-white">
                Verbatim Customer Testimonials ({SITE_MANIFEST.stats.vehiclesServiced} Vehicles Serviced)
              </h2>
              <p className="text-sm mt-1" style={{ color: '#B3B3B3' }}>
                Filter customer reviews by vehicle category.
              </p>
            </div>
            <div className="flex flex-wrap gap-2">
              {(['All', 'Four-Wheeler Owners', 'Two-Wheeler Owners'] as const).map((rf) => (
                <button
                  key={rf}
                  type="button"
                  data-controls="reviews-page-quote-grid"
                  onClick={() => setReviewFilter(rf)}
                  className="px-4 py-2 rounded-xl text-xs font-bold border transition-all"
                  style={{
                    backgroundColor: reviewFilter === rf ? '#EE452B' : '#171717',
                    borderColor: reviewFilter === rf ? '#EE452B' : '#333333',
                    color: '#FFFFFF',
                  }}
                >
                  {rf}
                </button>
              ))}
            </div>
          </div>

          {/* PROOF-B R2_P6: [data-quote-grid] >= 2 columns at 1440px */}
          <div
            id="reviews-page-quote-grid"
            data-quote-grid="true"
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(340px, 1fr))',
              gap: '24px',
            }}
          >
            {filteredQuotes.map((q) => (
              <div
                key={q.id}
                className="glass-card-hover p-6 rounded-2xl flex flex-col justify-between"
              >
                <blockquote
                  data-fact-id={q.id}
                  className="text-base font-medium text-white leading-relaxed"
                >
                  {q.quote}
                </blockquote>
                <div className="mt-4 pt-3 border-t border-[#333333] flex items-center justify-between">
                  <div>
                    <span className="font-heading font-bold text-sm text-white block">
                      {q.author}
                    </span>
                    <span className="text-xs font-semibold" style={{ color: '#F97415' }}>
                      {q.role}
                    </span>
                  </div>
                  <span className="text-xs font-bold px-2.5 py-1 rounded-full" style={{ backgroundColor: '#171717', color: '#EE452B' }}>
                    {q.vehicleCategory}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
