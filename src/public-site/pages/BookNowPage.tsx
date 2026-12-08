import React, { useState } from 'react';
import '../original-harvested.css';
import { SITE_MANIFEST } from '../config/siteManifest';
import { Tilt3DCard } from '../components/OriginalMrRedUI';
import { BrakeSuspensionBayStage } from '../components/stages/BrakeSuspensionBayStage';

export function BookNowPage() {
  const [bookVehicle, setBookVehicle] = useState<'Two-Wheeler' | 'Four-Wheeler' | 'Electric Scooter'>('Two-Wheeler');
  const [bookCorridor, setBookCorridor] = useState('HSR Layout');
  const [bookIssue, setBookIssue] = useState('Free Doorstep Inspection & General Checkup');
  const [bookSlot, setBookSlot] = useState<'Immediate 30-Min Emergency' | 'Same-Day Doorstep Slot'>('Immediate 30-Min Emergency');
  const [bookName, setBookName] = useState('');
  const [bookPhone, setBookPhone] = useState('');

  const whatsappBookingHref = `https://wa.me/919886919869?text=${encodeURIComponent(
    `Hi Mr Red OSB Service, I would like a Free Doorstep Inspection.\nVehicle: ${bookVehicle}\nArea: ${bookCorridor}\nService: ${bookIssue}\nUrgency: ${bookSlot}${bookName ? `\nName: ${bookName}` : ''}${bookPhone ? `\nPhone: ${bookPhone}` : ''}`
  )}`;

  return (
    <div data-page-module="BookNowPage" data-harvested-styles="true">
      <section
        id="hero"
        data-section="hero"
        className="py-10 border-b border-[#333333]"
        style={{ backgroundColor: '#171717', minHeight: '280px' }}
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-6">
          <div>
            <span className="text-xs font-bold uppercase tracking-wider" style={{ color: '#EE452B' }}>
              Zero Online Prepayment • Free Doorstep Inspection Included
            </span>
            <h1
              className="font-heading font-extrabold text-white mt-2 leading-tight"
              style={{ fontSize: 'clamp(2rem, 3.6vw, 3rem)' }}
            >
              Book a Doorstep Service in Bangalore
            </h1>
            <p className="mt-3 text-base leading-relaxed max-w-3xl" style={{ color: '#B3B3B3' }}>
              Configure your vehicle class, Bangalore locality, and symptom below to generate an instant WhatsApp dispatch ticket or connect directly with our HSR Layout (560102) rapid-response desk.
            </p>
          </div>

          <BrakeSuspensionBayStage
            selectedVehicle={bookVehicle}
            selectedCorridor={bookCorridor}
            selectedIssue={bookIssue}
          />
        </div>
      </section>

      <section
        id="book-now"
        data-section="tools"
        className="py-10"
        style={{ backgroundColor: '#1F1F1F', minHeight: '440px' }}
      >
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div
            data-sandbox="true"
            data-ui-chrome="true"
            data-component="BatchConfigurationSandbox"
          >
            <Tilt3DCard className="border border-[#333333]">
              <div className="flex flex-wrap items-center justify-between gap-2 pb-4 border-b border-[#333333]">
                <div>
                  <span className="text-xs font-bold uppercase tracking-wider" style={{ color: '#EE452B' }}>
                    Same-Day Doorstep Slot or Immediate Roadside Dispatch
                  </span>
                  <h2 className="font-heading font-bold text-2xl text-white mt-1">
                    Doorstep Mechanic Dispatch Configurator
                  </h2>
                </div>
                <span
                  data-sandbox-badge="true"
                  className="px-3 py-1 rounded-full text-xs font-bold"
                  style={{
                    backgroundColor: '#2B2B2B',
                    color: '#F97415',
                    fontSize: '12px',
                    opacity: 1,
                  }}
                >
                  INTERACTIVE ESTIMATE — SAMPLE DATA
                </span>
              </div>

              <div className="mt-6 grid grid-cols-1 lg:grid-cols-12 gap-8">
                <div className="lg:col-span-7 space-y-5">
                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider mb-2" style={{ color: '#B3B3B3' }}>
                      1. Vehicle Category
                    </label>
                    <div className="grid grid-cols-3 gap-2.5">
                      {(['Two-Wheeler', 'Four-Wheeler', 'Electric Scooter'] as const).map((vc) => (
                        <button
                          key={vc}
                          type="button"
                          data-controls="book-page-preview-card"
                          onClick={() => setBookVehicle(vc)}
                          className="p-3 rounded-xl text-xs font-bold border transition-all"
                          style={{
                            backgroundColor: bookVehicle === vc ? '#EE452B' : '#171717',
                            borderColor: bookVehicle === vc ? '#EE452B' : '#333333',
                            color: '#FFFFFF',
                          }}
                        >
                          {vc}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="mt-4">
                    <label className="block text-xs font-bold uppercase tracking-wider mb-2" style={{ color: '#B3B3B3' }}>
                      2. Bangalore Corridor
                    </label>
                    <div className="grid grid-cols-2 sm:grid-cols-5 gap-2">
                      {SITE_MANIFEST.corridors.map((c) => (
                        <button
                          key={c.id}
                          type="button"
                          data-controls="book-page-preview-card"
                          onClick={() => setBookCorridor(c.name)}
                          className="p-2 rounded-lg text-xs font-semibold border text-center"
                          style={{
                            backgroundColor: bookCorridor === c.name ? '#2B2B2B' : '#171717',
                            borderColor: bookCorridor === c.name ? '#F97415' : '#333333',
                            color: '#E6E6E6',
                          }}
                        >
                          {c.name}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="mt-4">
                    <label className="block text-xs font-bold uppercase tracking-wider mb-2" style={{ color: '#B3B3B3' }}>
                      3. Required Service / Symptom
                    </label>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                      {[
                        'Free Doorstep Inspection & General Checkup',
                        '24/7 Emergency Battery Jumpstart',
                        'Flat Tyre / Tubeless Puncture Repair',
                        'Periodic Engine Oil & Filter Service',
                        'Brake Pad, Clutch Cable or Chain Repair',
                        'EV Motor, BMS or Throttle Diagnostics',
                      ].map((issue) => (
                        <button
                          key={issue}
                          type="button"
                          data-controls="book-page-preview-card"
                          onClick={() => setBookIssue(issue)}
                          className="p-2.5 rounded-lg text-xs font-medium border text-left"
                          style={{
                            backgroundColor: bookIssue === issue ? '#2B2B2B' : '#171717',
                            borderColor: bookIssue === issue ? '#EE452B' : '#333333',
                            color: '#FFFFFF',
                          }}
                        >
                          {issue}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div>
                      <label htmlFor="book-page-name" className="block text-xs font-semibold mb-1" style={{ color: '#B3B3B3' }}>
                        Your Name (Optional)
                      </label>
                      <input
                        id="book-page-name"
                        type="text"
                        value={bookName}
                        onChange={(e) => setBookName(e.target.value)}
                        placeholder="e.g. Karthik"
                        className="w-full px-3 py-2.5 rounded-lg text-sm border border-[#333333]"
                        style={{ backgroundColor: '#171717', color: '#FFFFFF' }}
                      />
                    </div>
                    <div>
                      <label htmlFor="book-page-phone" className="block text-xs font-semibold mb-1" style={{ color: '#B3B3B3' }}>
                        Callback Phone (Optional)
                      </label>
                      <input
                        id="book-page-phone"
                        type="tel"
                        value={bookPhone}
                        onChange={(e) => setBookPhone(e.target.value)}
                        placeholder="10-digit mobile number"
                        className="w-full px-3 py-2.5 rounded-lg text-sm border border-[#333333]"
                        style={{ backgroundColor: '#171717', color: '#FFFFFF' }}
                      />
                    </div>
                  </div>
                </div>

                <div className="lg:col-span-5">
                  <div
                    id="book-page-preview-card"
                    className="p-6 rounded-2xl border border-[#333333] h-full flex flex-col justify-between"
                    style={{ backgroundColor: '#171717' }}
                  >
                    <div>
                      <span className="text-xs font-bold uppercase" style={{ color: '#F97415' }}>
                        Live Dispatch Ticket Summary
                      </span>
                      <h3 className="font-heading font-bold text-xl text-white mt-2">
                        {bookVehicle} Service in {bookCorridor}
                      </h3>
                      <p className="text-sm mt-2" style={{ color: '#B3B3B3' }}>
                        Selected Task: <strong className="text-white">{bookIssue}</strong>
                      </p>

                      <div className="mt-4 flex gap-2">
                        {(['Immediate 30-Min Emergency', 'Same-Day Doorstep Slot'] as const).map((slot) => (
                          <button
                            key={slot}
                            type="button"
                            data-controls="book-page-preview-card"
                            onClick={() => setBookSlot(slot)}
                            className="flex-1 py-2 px-2.5 rounded-lg text-xs font-bold border"
                            style={{
                              backgroundColor: bookSlot === slot ? '#EE452B' : '#1F1F1F',
                              borderColor: bookSlot === slot ? '#EE452B' : '#333333',
                              color: '#FFFFFF',
                            }}
                          >
                            {slot}
                          </button>
                        ))}
                      </div>

                      <div className="mt-4 p-3 rounded-xl border border-[#333333] text-xs" style={{ backgroundColor: '#1F1F1F', color: '#B3B3B3' }}>
                        <div>• Dispatch Mode: <strong className="text-white">{bookSlot}</strong></div>
                        <div className="mt-1">• Hub Coverage: <strong className="text-white">Near HSR Layout (560102)</strong></div>
                        <div className="mt-1">• Pricing Policy: <strong className="text-white">Free Doorstep Inspection before quote</strong></div>
                      </div>
                    </div>

                    <div className="mt-6 flex flex-col gap-2.5">
                      <a
                        href={`/portal/dashboard/book?${new URLSearchParams({ vehicle: bookVehicle, area: bookCorridor, service: bookIssue, urgency: bookSlot })}`}
                        className="w-full py-3.5 px-4 rounded-xl font-bold text-sm text-center text-white"
                        style={{ backgroundColor: '#EE452B' }}
                      >
                        Continue to online booking →
                      </a>
                      <a
                        href={whatsappBookingHref}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="w-full py-3 px-4 rounded-xl font-bold text-sm text-center border border-[#333333]"
                        style={{ backgroundColor: '#1F1F1F', color: '#FFFFFF' }}
                      >
                        Confirm via Instant WhatsApp →
                      </a>
                      <a
                        href={`tel:${SITE_MANIFEST.contact.phoneRaw}`}
                        className="w-full py-3 px-4 rounded-xl font-bold text-sm text-center border border-[#333333]"
                        style={{ backgroundColor: '#1F1F1F', color: '#FFFFFF' }}
                      >
                        Or {SITE_MANIFEST.contact.callBadge}: {SITE_MANIFEST.contact.phoneDisplay}
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            </Tilt3DCard>
          </div>
        </div>
      </section>
    </div>
  );
}
