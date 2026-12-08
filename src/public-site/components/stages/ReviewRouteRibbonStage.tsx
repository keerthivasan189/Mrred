import React, { useState } from 'react';
import { SITE_MANIFEST } from '../../config/siteManifest';

export function ReviewRouteRibbonStage() {
  const [selectedQuoteId, setSelectedQuoteId] = useState<string>(
    SITE_MANIFEST.verbatimQuotes[0].id
  );
  const activeQuote =
    SITE_MANIFEST.verbatimQuotes.find((q) => q.id === selectedQuoteId) ||
    SITE_MANIFEST.verbatimQuotes[0];

  return (
    <div
      data-svg-stage="review-route-ribbon"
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
            Interactive Bangalore Rescue Route Ribbon • {SITE_MANIFEST.stats.satisfaction} Satisfaction
          </span>
          <h2 className="font-heading font-bold text-xl sm:text-2xl text-white mt-2">
            Trace Verified Customer Recoveries Across Bangalore
          </h2>
        </div>
        <span className="text-xs font-semibold" style={{ color: '#F97415' }}>
          {SITE_MANIFEST.stats.vehiclesServiced} Vehicles Serviced • {SITE_MANIFEST.stats.mechanics} Mechanics
        </span>
      </div>

      {/* Bespoke Inline SVG Route Ribbon */}
      <div className="mt-5 rounded-xl border border-[#333333] p-4" style={{ backgroundColor: '#141414' }}>
        <svg
          viewBox="0 0 880 180"
          className="w-full h-auto"
          role="img"
          aria-label="Bangalore Customer Rescue Route Ribbon"
        >
          <defs>
            <linearGradient id="ribbonGrad" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#EE452B" />
              <stop offset="50%" stopColor="#F97415" />
              <stop offset="100%" stopColor="#EE452B" />
            </linearGradient>
          </defs>
          <rect x="0" y="0" width="880" height="180" rx="14" fill="#141414" />
          <path
            d="M 60 110 C 210 35, 340 145, 460 80 C 590 20, 710 135, 820 70"
            fill="none"
            stroke="#2B2B2B"
            strokeWidth="10"
            strokeLinecap="round"
          />
          <path
            d="M 60 110 C 210 35, 340 145, 460 80 C 590 20, 710 135, 820 70"
            fill="none"
            stroke="url(#ribbonGrad)"
            strokeWidth="4"
            strokeDasharray="10 6"
            strokeLinecap="round"
          />
          {[
            { cx: 110, cy: 86, label: '01 • Rahul S. (Car Owner)' },
            { cx: 330, cy: 112, label: '02 • Priya M. (Two-Wheeler)' },
            { cx: 560, cy: 62, label: '03 • Karthik R. (Fleet)' },
            { cx: 780, cy: 82, label: '04 • Ananya D. (Commuter)' },
          ].map((pt, idx) => {
            const q = SITE_MANIFEST.verbatimQuotes[idx];
            const isSel = q && q.id === activeQuote.id;
            return (
              <g key={pt.label}>
                <circle
                  cx={pt.cx}
                  cy={pt.cy}
                  r={isSel ? 13 : 9}
                  fill={isSel ? '#EE452B' : '#1F1F1F'}
                  stroke="#F97415"
                  strokeWidth="3"
                />
                <text
                  x={pt.cx}
                  y={pt.cy + 30}
                  textAnchor="middle"
                  fill={isSel ? '#FFFFFF' : '#B3B3B3'}
                  fontSize="12"
                  fontWeight="700"
                >
                  {pt.label}
                </text>
              </g>
            );
          })}
        </svg>
      </div>

      <div
        id="ribbon-story-panel"
        className="mt-5 p-5 rounded-xl border border-[#333333] flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4"
        style={{ backgroundColor: '#171717' }}
      >
        <div>
          <span className="text-xs font-bold uppercase" style={{ color: '#F97415' }}>
            Highlighted Service Log • {activeQuote.vehicleCategory}
          </span>
          <p className="text-sm font-medium text-white mt-1">
            {activeQuote.author} ({activeQuote.role}) — Verified Mr Red OSB Service Customer
          </p>
        </div>
        <a
          href="/portal/dashboard/book"
          className="px-4 py-2 rounded-lg text-xs font-bold text-white shrink-0"
          style={{ backgroundColor: '#EE452B' }}
        >
          Book Your Doorstep Inspection →
        </a>
      </div>
    </div>
  );
}
