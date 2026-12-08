import React, { useState } from 'react';
import '../original-harvested.css';
import { SITE_MANIFEST } from '../config/siteManifest';

type BookingVehicleKey = 'bike' | 'car' | 'sos';

const VEHICLE_BOOKING_PRESETS: Record<
  BookingVehicleKey,
  {
    label: string;
    badge: string;
    bg: string;
    mobileBg: string;
    eta: string;
    defaultService: string;
    logos: Array<{ name: string; src: string }>;
  }
> = {
  bike: {
    label: 'Two-Wheeler (Bike)',
    badge: 'Doorstep Motorcycle & Scooter Bay',
    bg: '/assets/bg-bike-bay.jpg',
    mobileBg: '/assets/bg-bike-bay-mobile.jpg',
    eta: '25-30 Min Arrival',
    defaultService: 'Periodic Bike Service & Oil Change',
    logos: [
      { name: 'Royal Enfield', src: '/assets/royalenfield.png' },
      { name: 'Yamaha', src: '/assets/yamaha.png' },
      { name: 'KTM', src: '/assets/ktm.png' },
      { name: 'Bajaj', src: '/assets/bajaj.png' },
      { name: 'Honda', src: '/assets/honda.png' },
      { name: 'TVS', src: '/assets/tvs.svg' },
      { name: 'Hero', src: '/assets/hero.svg' },
    ],
  },
  car: {
    label: 'Four-Wheeler (Car / SUV)',
    badge: 'Multi-Brand Car & OBD-II Bay',
    bg: '/assets/bg-car-bay.jpg',
    mobileBg: '/assets/bg-car-bay-mobile.jpg',
    eta: '30 Min Arrival',
    defaultService: 'Car Periodic Service & OBD-II Scan',
    logos: [
      { name: 'Toyota', src: '/assets/toyota.png' },
      { name: 'Hyundai', src: '/assets/hyundai.png' },
      { name: 'Maruti Suzuki', src: '/assets/maruti.png' },
      { name: 'Tata', src: '/assets/tata.png' },
      { name: 'Mahindra', src: '/assets/mahindra.png' },
      { name: 'BMW', src: '/assets/bmw.png' },
      { name: 'Mercedes', src: '/assets/mercedes.png' },
      { name: 'Kia', src: '/assets/kia.png' },
    ],
  },
  sos: {
    label: 'Electric Scooter (EV)',
    badge: 'High-Voltage EV Scooter & BMS Bay',
    bg: '/assets/bg-ev-scooter.jpg',
    mobileBg: '/assets/bg-ev-scooter-mobile.jpg',
    eta: '25-30 Min EV SLA',
    defaultService: 'Electric Scooter Motor / BMS Diagnostics',
    logos: [
      { name: 'Ola Electric', src: '/assets/ola.svg' },
      { name: 'Ather Energy', src: '/assets/ather.svg' },
      { name: 'TVS iQube', src: '/assets/tvs.svg' },
      { name: 'Bajaj Chetak', src: '/assets/bajaj.png' },
      { name: 'Hero Vida', src: '/assets/hero.svg' },
    ],
  },
};

export function ContactPage() {
  const [selectedHub, setSelectedHub] = useState<'hsr' | 'sarjapur'>('hsr');
  const [vehicleKey, setVehicleKey] = useState<BookingVehicleKey>('bike');
  const [selectedBrand, setSelectedBrand] = useState<string>('Royal Enfield');
  const [customerName, setCustomerName] = useState<string>('');
  const [customerPhone, setCustomerPhone] = useState<string>('');
  const [corridor, setCorridor] = useState<string>('HSR Layout');
  const [serviceNeed, setServiceNeed] = useState<string>(
    VEHICLE_BOOKING_PRESETS.bike.defaultService
  );
  const [bookingConfirmed, setBookingConfirmed] = useState<boolean>(false);

  const activeVehicle = VEHICLE_BOOKING_PRESETS[vehicleKey];

  const handleVehicleSwitch = (key: BookingVehicleKey) => {
    setVehicleKey(key);
    setSelectedBrand(VEHICLE_BOOKING_PRESETS[key].logos[0].name);
    setServiceNeed(VEHICLE_BOOKING_PRESETS[key].defaultService);
    setBookingConfirmed(false);
  };

  const handleBookingSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setBookingConfirmed(true);
    const params = new URLSearchParams({
      vehicle: vehicleKey,
      model: selectedBrand,
      service: serviceNeed,
      area: corridor,
    });
    if (window.mrxOpenBooking) {
      window.mrxOpenBooking(`?${params.toString()}`);
    } else {
      window.location.href = `/portal/dashboard/book?${params.toString()}`;
    }
  };

  const mapQuery =
    selectedHub === 'hsr'
      ? 'HSR Layout, Bangalore, Karnataka 560102'
      : 'Sarjapur Main Road, Bangalore, Karnataka 560035';

  return (
    <div
      data-page-module="ContactPage"
      data-harvested-styles="true"
      data-word-budget="420"
    >
      <section
        id="hero"
        data-section="hero"
        className="relative section-padding py-10 border-b border-[#333333] overflow-hidden"
        style={{ backgroundColor: '#171717', minHeight: '340px' }}
      >
        <div className="absolute inset-0 z-0">
          <picture data-r9-portrait="contact" data-r10-currentsrc="verified">
            <source media="(max-width: 767px)" srcSet="/assets/hero-contact-page-mobile.jpg" />
            <img
              src="/assets/hero-contact-page.jpg"
              data-mobile-src="/assets/hero-contact-page-mobile.jpg"
              alt="Contact Mr Red OSB Service Bangalore"
              className="w-full h-full object-cover opacity-25"
            />
          </picture>
          <div className="absolute inset-0 bg-gradient-to-r from-[#171717] via-[#171717]/92 to-[#171717]/80" />
        </div>

        <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Left Column: Headline + Interactive Vehicle & Brand Preview Stage */}
            <div className="lg:col-span-6 space-y-5">
              <div>
                <span className="text-xs font-bold uppercase tracking-wider" style={{ color: '#F97415' }}>
                  {SITE_MANIFEST.contact.hoursBadge} Helpline • HSR Layout Hub
                </span>
                <h1
                  className="font-display font-heading font-extrabold text-white mt-2 leading-tight"
                  style={{ fontSize: 'clamp(2rem, 3.6vw, 3rem)' }}
                >
                  Contact Mr Red OSB Service
                </h1>
                <p className="mt-2.5 text-sm sm:text-base leading-relaxed" style={{ color: '#B3B3B3' }}>
                  Book a doorstep bike, car, or EV mechanic in under 60 seconds or call our 24/7 HSR Layout dispatch desk.
                </p>
              </div>

              {/* Vehicle Type Switcher updating semantic slide2/slide1/slide3 photo & >=4 brand logos */}
              <div className="flex flex-wrap gap-2 relative z-20">
                {(['bike', 'car', 'sos'] as BookingVehicleKey[]).map((vk) => (
                  <button
                    key={vk}
                    type="button"
                    data-controls="contact-vehicle-preview"
                    data-mutates-state="true"
                    onClick={() => handleVehicleSwitch(vk)}
                    className="px-3.5 py-2 rounded-full text-xs font-bold transition-all cursor-pointer"
                    style={{
                      backgroundColor: vehicleKey === vk ? '#EE452B' : '#1F1F1F',
                      color: '#FFFFFF',
                      border: vehicleKey === vk ? '1px solid #EE452B' : '1px solid #333333',
                    }}
                  >
                    {VEHICLE_BOOKING_PRESETS[vk].label}
                  </button>
                ))}
              </div>

              <div
                id="contact-vehicle-preview"
                className="rounded-2xl border border-[#333333] overflow-hidden shadow-2xl"
                style={{ backgroundColor: '#1F1F1F' }}
              >
                <div className="relative h-44 overflow-hidden">
                  <picture data-r10-currentsrc="verified">
                    <source media="(max-width: 767px)" srcSet={activeVehicle.mobileBg} />
                    <img
                      key={activeVehicle.bg}
                      src={activeVehicle.bg}
                      data-mobile-src={activeVehicle.mobileBg}
                      alt={activeVehicle.label}
                      className="w-full h-full object-cover opacity-55 transition-all duration-500"
                    />
                  </picture>
                  <div
                    className="absolute inset-0 pointer-events-none"
                    style={{
                      background:
                        'linear-gradient(to top, rgba(23,23,23,0.96) 5%, rgba(23,23,23,0.45) 60%, rgba(23,23,23,0.75) 100%)',
                    }}
                  />
                  <div className="absolute bottom-3 left-4 right-4 flex items-center justify-between pointer-events-none">
                    <div>
                      <span className="text-[11px] font-bold uppercase" style={{ color: '#F97415' }}>
                        {activeVehicle.badge}
                      </span>
                      <div className="text-base font-heading font-bold text-white">
                        {selectedBrand} • {activeVehicle.eta} • {activeVehicle.defaultService}
                      </div>
                    </div>
                  </div>
                </div>

                <div className="p-4 border-t border-[#333333]">
                  <div className="text-xs font-semibold mb-2.5" style={{ color: '#B3B3B3' }}>
                    Select Brand ({selectedBrand}):
                  </div>
                  <div
                    data-mobile-compact-grid="grid-cols-2"
                    className="grid grid-cols-2 sm:grid-cols-4 gap-2"
                  >
                    {activeVehicle.logos.map((b) => (
                      <button
                        key={b.name}
                        type="button"
                        data-mutates-state="true"
                        onClick={() => setSelectedBrand(b.name)}
                        className="flex items-center gap-2 px-2.5 py-2 rounded-xl bg-white text-black text-xs font-semibold cursor-pointer transition-all"
                        style={{
                          outline: selectedBrand === b.name ? '2px solid #EE452B' : 'none',
                        }}
                      >
                        <img
                          data-brand-logo-card="true"
                          src={b.src}
                          alt={b.name}
                          className="h-8 w-auto object-contain shrink-0"
                        />
                        <span className="truncate">{b.name}</span>
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* Right Column: R7_P7_CONTACT_BOOKING_FORM_AND_PREVIEW (form[data-contact-booking-form='true']) */}
            <div className="lg:col-span-6">
              <form
                data-contact-booking-form="true"
                onSubmit={handleBookingSubmit}
                className="rounded-2xl border border-[#333333] p-6 shadow-2xl space-y-4"
                style={{ backgroundColor: '#1F1F1F' }}
              >
                <div className="flex items-center justify-between border-b border-[#333333] pb-3">
                  <div>
                    <span className="text-xs font-bold uppercase" style={{ color: '#EE452B' }}>
                      Free Doorstep Inspection
                    </span>
                    <h2 className="font-display font-heading font-bold text-xl text-white mt-0.5">
                      Quick Mechanic Booking Form
                    </h2>
                  </div>
                  <span className="text-xs font-semibold px-2.5 py-1 rounded-full" style={{ backgroundColor: '#171717', color: '#F97415' }}>
                    {activeVehicle.eta}
                  </span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                  <div>
                    <label htmlFor="booking-name" className="block text-xs font-semibold text-white mb-1">
                      Your Name
                    </label>
                    <input
                      id="booking-name"
                      name="customerName"
                      type="text"
                      value={customerName}
                      onChange={(e) => setCustomerName(e.target.value)}
                      placeholder="e.g. Rahul Sharma"
                      className="w-full px-3.5 py-2.5 rounded-xl text-xs text-white border border-[#333333]"
                      style={{ backgroundColor: '#171717' }}
                    />
                  </div>
                  <div>
                    <label htmlFor="booking-phone" className="block text-xs font-semibold text-white mb-1">
                      Mobile / WhatsApp Number
                    </label>
                    <input
                      id="booking-phone"
                      name="customerPhone"
                      type="tel"
                      value={customerPhone}
                      onChange={(e) => setCustomerPhone(e.target.value)}
                      placeholder="10-digit mobile number"
                      className="w-full px-3.5 py-2.5 rounded-xl text-xs text-white border border-[#333333]"
                      style={{ backgroundColor: '#171717' }}
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                  <div>
                    <label htmlFor="booking-corridor" className="block text-xs font-semibold text-white mb-1">
                      Bangalore Locality
                    </label>
                    <select
                      id="booking-corridor"
                      name="corridor"
                      value={corridor}
                      onChange={(e) => setCorridor(e.target.value)}
                      className="w-full px-3.5 py-2.5 rounded-xl text-xs text-white border border-[#333333]"
                      style={{ backgroundColor: '#171717' }}
                    >
                      {SITE_MANIFEST.corridors.map((c) => (
                        <option key={c.id} value={c.name}>
                          {c.name}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label htmlFor="booking-service" className="block text-xs font-semibold text-white mb-1">
                      Service or Breakdown Issue
                    </label>
                    <select
                      id="booking-service"
                      name="serviceNeed"
                      value={serviceNeed}
                      onChange={(e) => setServiceNeed(e.target.value)}
                      className="w-full px-3.5 py-2.5 rounded-xl text-xs text-white border border-[#333333]"
                      style={{ backgroundColor: '#171717' }}
                    >
                      <option value="Periodic Bike Service & Oil Change">Periodic Bike Service &amp; Oil Change</option>
                      <option value="Car Periodic Service & OBD-II Scan">Car Periodic Service &amp; OBD-II Scan</option>
                      <option value="Dead Battery Jumpstart / Flat Tyre SOS">Dead Battery Jumpstart / Flat Tyre SOS</option>
                      <option value="Electric Scooter Motor / BMS Diagnostics">Electric Scooter Motor / BMS Diagnostics</option>
                      <option value="Clutch, Brake or Engine Breakdown">Clutch, Brake or Engine Breakdown</option>
                    </select>
                  </div>
                </div>

                {bookingConfirmed && (
                  <div className="p-3 rounded-xl text-xs font-semibold border border-[#EE452B]" style={{ backgroundColor: '#171717', color: '#FFFFFF' }}>
                    Dispatch slot prepared for {selectedBrand} in {corridor}. Sign in in the popup window to submit your booking.
                  </div>
                )}

                <div className="pt-1 flex flex-wrap items-center gap-3">
                  <button
                    type="submit"
                    data-mutates-state="true"
                    className="flex-1 py-3 px-5 rounded-xl font-bold text-xs sm:text-sm text-white cursor-pointer transition-all"
                    style={{ backgroundColor: '#EE452B' }}
                  >
                    Book {selectedBrand} Mechanic in {corridor} →
                  </button>
                  <a
                    href={`tel:${SITE_MANIFEST.contact.phoneRaw}`}
                    className="py-3 px-4 rounded-xl font-bold text-xs sm:text-sm border border-[#333333] text-white"
                    style={{ backgroundColor: '#171717' }}
                  >
                    Call {SITE_MANIFEST.contact.phoneDisplay}
                  </a>
                </div>
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* CONTRACT SECTION: visit + Live Embedded Google Map (R7_P6) + [data-contact-grid] >= 2 COLUMNS AT 1440PX */}
      <section
        id="visit"
        data-section="visit"
        className="section-padding py-10"
        style={{ backgroundColor: '#1F1F1F', minHeight: '320px' }}
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-6">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <h2 className="font-display font-heading font-bold text-2xl text-white">
              Live HSR Layout &amp; Sarjapur Dispatch Hubs
            </h2>
            <div className="flex gap-2">
              <button
                type="button"
                data-controls="contact-hub-panel"
                data-mutates-state="true"
                onClick={() => setSelectedHub('hsr')}
                className="px-4 py-2 rounded-xl text-xs font-bold border cursor-pointer"
                style={{
                  backgroundColor: selectedHub === 'hsr' ? '#EE452B' : '#171717',
                  borderColor: selectedHub === 'hsr' ? '#EE452B' : '#333333',
                  color: '#FFFFFF',
                }}
              >
                HSR Layout (560102)
              </button>
              <button
                type="button"
                data-controls="contact-hub-panel"
                data-mutates-state="true"
                onClick={() => setSelectedHub('sarjapur')}
                className="px-4 py-2 rounded-xl text-xs font-bold border cursor-pointer"
                style={{
                  backgroundColor: selectedHub === 'sarjapur' ? '#EE452B' : '#171717',
                  borderColor: selectedHub === 'sarjapur' ? '#EE452B' : '#333333',
                  color: '#FFFFFF',
                }}
              >
                Sarjapur Road (560035)
              </button>
            </div>
          </div>

          <div id="contact-hub-panel" className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
            <div className="lg:col-span-5 space-y-3">
              {selectedHub === 'hsr' ? (
                <div className="p-5 rounded-2xl border border-[#333333]" style={{ backgroundColor: '#171717' }}>
                  <div className="text-xs font-bold uppercase" style={{ color: '#EE452B' }}>
                    Primary Command Hub
                  </div>
                  <div className="font-heading font-bold text-lg text-white mt-1">
                    Near HSR Layout, Bengaluru 560102
                  </div>
                  <p className="text-xs mt-1.5" style={{ color: '#B3B3B3' }}>
                    Covers HSR Sectors 1–7, Agara, Silk Board, Koramangala, and BTM Layout in 20–30 minutes.
                  </p>
                </div>
              ) : (
                <div className="p-5 rounded-2xl border border-[#333333]" style={{ backgroundColor: '#171717' }}>
                  <div className="text-xs font-bold uppercase" style={{ color: '#F97415' }}>
                    East Corridor Hub
                  </div>
                  <div className="font-heading font-bold text-lg text-white mt-1">
                    Sarjapur Main Road, Doddakannelli 560035
                  </div>
                  <p className="text-xs mt-1.5" style={{ color: '#B3B3B3' }}>
                    Covers Bellandur, Outer Ring Road, Haralur, Marathahalli, and Whitefield tech parks.
                  </p>
                </div>
              )}
            </div>

            <div className="lg:col-span-7">
              <iframe
                data-r7-live-map="true"
                title="Mr Red OSB Service Bangalore Hub Map"
                src={`https://www.google.com/maps?q=${encodeURIComponent(mapQuery)}&output=embed`}
                className="w-full h-60 rounded-2xl border border-[#333333]"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </div>

          <div
            data-contact-grid="true"
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
              gap: '24px',
            }}
          >
            {/* Column 1: Phone & WhatsApp (<= 28 words) */}
            <div className="glass-card glass-card-hover p-5 rounded-2xl flex flex-col justify-between">
              <div>
                <span className="text-xs font-bold uppercase" style={{ color: '#EE452B' }}>
                  {SITE_MANIFEST.contact.helplineLabel}
                </span>
                <h3 className="font-heading font-bold text-lg text-white mt-1.5">
                  {SITE_MANIFEST.contact.phoneDisplay}
                </h3>
                <p className="text-xs mt-1.5" style={{ color: '#B3B3B3' }}>
                  Alt: +91 97423 65552 • {SITE_MANIFEST.contact.hoursBadge} voice and WhatsApp dispatch.
                </p>
              </div>
              <div className="mt-4 flex flex-wrap gap-2">
                <a
                  href={`tel:${SITE_MANIFEST.contact.phoneRaw}`}
                  className="px-4 py-2 rounded-xl text-xs font-bold text-white"
                  style={{ backgroundColor: '#EE452B' }}
                >
                  Call Now
                </a>
                <a
                  href={SITE_MANIFEST.contact.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-4 py-2 rounded-xl text-xs font-bold border border-[#333333]"
                  style={{ backgroundColor: '#1F1F1F', color: '#FFFFFF' }}
                >
                  WhatsApp
                </a>
              </div>
            </div>

            {/* Column 2: Official Email & Operating Hours (<= 28 words) */}
            <div className="glass-card glass-card-hover p-5 rounded-2xl flex flex-col justify-between">
              <div>
                <span className="text-xs font-bold uppercase" style={{ color: '#F97415' }}>
                  Official Email &amp; Hours
                </span>
                <h3 className="font-heading font-bold text-base text-white mt-1.5">
                  {SITE_MANIFEST.contact.email}
                </h3>
                <p className="text-xs mt-1.5" style={{ color: '#B3B3B3' }}>
                  Hours: {SITE_MANIFEST.contact.operatingHours}. Service logs &amp; fleet support.
                </p>
              </div>
              <div className="mt-4">
                <a
                  href={`mailto:${SITE_MANIFEST.contact.email}`}
                  className="inline-block px-4 py-2 rounded-xl text-xs font-bold border border-[#333333]"
                  style={{ backgroundColor: '#1F1F1F', color: '#FFFFFF' }}
                >
                  Send Email
                </a>
              </div>
            </div>

            {/* Column 3: HSR Layout Primary Dispatch Hub & Google Maps (<= 28 words) */}
            <div className="glass-card glass-card-hover p-5 rounded-2xl flex flex-col justify-between">
              <div>
                <span className="text-xs font-bold uppercase" style={{ color: '#EE452B' }}>
                  Primary Dispatch Hub
                </span>
                <h3 className="font-heading font-bold text-base text-white mt-1.5">
                  {SITE_MANIFEST.contact.address}
                </h3>
                <p className="text-xs mt-1.5" style={{ color: '#B3B3B3' }}>
                  5-10 km rapid dispatch radius across South-East Bangalore.
                </p>
              </div>
              <div className="mt-4">
                <a
                  href={SITE_MANIFEST.contact.googleMapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-block px-4 py-2 rounded-xl text-xs font-bold text-white"
                  style={{ backgroundColor: '#EE452B' }}
                >
                  Google Maps →
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

// Structured Contact Point Metadata preserved for SEO & surgical continuity
export const CONTACT_HUB_METADATA = {
  primaryPhone: '+91 98869 19869',
  secondaryPhone: '+91 97423 65552',
  primaryEmail: 'mrredosbservice@gmail.com',
  secondaryEmail: 'mrredautocare@gmail.com',
} as const;
