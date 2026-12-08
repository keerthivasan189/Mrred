import React, { useState, useEffect, useRef } from 'react';

export const ORIGINAL_UI_SOURCE = 'OriginalMrRedUI';

export const HARVESTED_SVGS = {
  "drivingCar": "<svg viewBox=\"0 0 120 40\" fill=\"none\" class=\"w-28 h-10 text-[#EE452B] opacity-75\"><path d=\"M20 28c0-3.3 2.7-6 6-6s6 2.7 6 6M88 28c0-3.3 2.7-6 6-6s6 2.7 6 6\" stroke=\"currentColor\" stroke-width=\"2\"></path><path d=\"M10 24h100c2 0 4-2 4-4v-2c0-2-1-4-3-5l-20-8c-2-1-4-1.5-6-1.5H40c-3 0-5 1-7 3l-12 8c-3 2-5 4-5 6v0c0 2 1.5 3.5 3.5 3.5H10z\" stroke=\"currentColor\" stroke-width=\"1.5\" fill=\"currentColor\" fill-opacity=\"0.1\"></path><line x1=\"45\" y1=\"4\" x2=\"40\" y2=\"20\" stroke=\"currentColor\" stroke-width=\"1\" opacity=\"0.5\"></line><line x1=\"75\" y1=\"4\" x2=\"80\" y2=\"20\" stroke=\"currentColor\" stroke-width=\"1\" opacity=\"0.5\"></line></svg>",
  "drivingBike": "<svg viewBox=\"0 0 100 50\" fill=\"none\" class=\"w-24 h-12 text-[#F97415] opacity-75\"><circle cx=\"20\" cy=\"38\" r=\"10\" stroke=\"currentColor\" stroke-width=\"1.5\" fill=\"currentColor\" fill-opacity=\"0.05\"></circle><circle cx=\"80\" cy=\"38\" r=\"10\" stroke=\"currentColor\" stroke-width=\"1.5\" fill=\"currentColor\" fill-opacity=\"0.05\"></circle><path d=\"M20 38L35 18h15l5 10h10l15-10v20\" stroke=\"currentColor\" stroke-width=\"1.5\" fill=\"none\"></path><path d=\"M50 28l8-14h12l5 6\" stroke=\"currentColor\" stroke-width=\"1.5\"></path><circle cx=\"56\" cy=\"12\" r=\"3\" stroke=\"currentColor\" stroke-width=\"1\"></circle></svg>",
  "explorerBike": "<svg viewBox=\"0 0 200 110\" fill=\"none\" class=\"w-full max-w-[280px] h-36 mx-auto text-[#E6E6E6] drop-shadow-[0_0_12px_rgba(238,69,43,0.35)]\"><circle cx=\"40\" cy=\"85\" r=\"20\" stroke=\"currentColor\" stroke-width=\"2\" fill=\"currentColor\" fill-opacity=\"0.05\"></circle><circle cx=\"40\" cy=\"85\" r=\"10\" stroke=\"currentColor\" stroke-width=\"1\" fill=\"none\"></circle><circle cx=\"40\" cy=\"85\" r=\"3\" fill=\"currentColor\" fill-opacity=\"0.3\"></circle><circle cx=\"160\" cy=\"85\" r=\"20\" stroke=\"currentColor\" stroke-width=\"2\" fill=\"currentColor\" fill-opacity=\"0.05\"></circle><circle cx=\"160\" cy=\"85\" r=\"10\" stroke=\"currentColor\" stroke-width=\"1\" fill=\"none\"></circle><circle cx=\"160\" cy=\"85\" r=\"3\" fill=\"currentColor\" fill-opacity=\"0.3\"></circle><line x1=\"40\" y1=\"85\" x2=\"58\" y2=\"85\" stroke=\"currentColor\" stroke-width=\"0.5\" opacity=\"0.3\"></line><line x1=\"40\" y1=\"85\" x2=\"52.72792206135786\" y2=\"97.72792206135786\" stroke=\"currentColor\" stroke-width=\"0.5\" opacity=\"0.3\"></line><line x1=\"40\" y1=\"85\" x2=\"40\" y2=\"103\" stroke=\"currentColor\" stroke-width=\"0.5\" opacity=\"0.3\"></line><line x1=\"40\" y1=\"85\" x2=\"27.272077938642145\" y2=\"97.72792206135786\" stroke=\"currentColor\" stroke-width=\"0.5\" opacity=\"0.3\"></line><line x1=\"160\" y1=\"85\" x2=\"178\" y2=\"85\" stroke=\"currentColor\" stroke-width=\"0.5\" opacity=\"0.3\"></line><line x1=\"160\" y1=\"85\" x2=\"172.72792206135784\" y2=\"97.72792206135786\" stroke=\"currentColor\" stroke-width=\"0.5\" opacity=\"0.3\"></line><line x1=\"160\" y1=\"85\" x2=\"160\" y2=\"103\" stroke=\"currentColor\" stroke-width=\"0.5\" opacity=\"0.3\"></line><line x1=\"160\" y1=\"85\" x2=\"147.27207793864216\" y2=\"97.72792206135786\" stroke=\"currentColor\" stroke-width=\"0.5\" opacity=\"0.3\"></line><path d=\"M40 85 L70 45 L110 40 L140 55 L160 85\" stroke=\"currentColor\" stroke-width=\"2\" fill=\"none\"></path><path d=\"M70 45 L90 85\" stroke=\"currentColor\" stroke-width=\"2\"></path><path d=\"M72 42 Q90 30, 112 38 L108 48 Q88 38, 72 48 Z\" stroke=\"currentColor\" stroke-width=\"1.5\" fill=\"currentColor\" fill-opacity=\"0.1\"></path><path d=\"M108 38 Q120 32, 138 40 L135 45 Q118 38, 110 44 Z\" stroke=\"currentColor\" stroke-width=\"1.5\" fill=\"currentColor\" fill-opacity=\"0.08\"></path><path d=\"M68 42 L58 25 M58 25 L48 20 M58 25 L68 20\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\"></path><path d=\"M140 60 L165 65 L170 70 L160 72\" stroke=\"currentColor\" stroke-width=\"1.5\" fill=\"none\"></path><rect x=\"80\" y=\"55\" width=\"25\" height=\"20\" rx=\"3\" stroke=\"currentColor\" stroke-width=\"1.5\" fill=\"currentColor\" fill-opacity=\"0.06\"></rect><circle cx=\"55\" cy=\"30\" r=\"5\" stroke=\"currentColor\" stroke-width=\"1.5\" fill=\"currentColor\" fill-opacity=\"0.15\"></circle><path d=\"M25 72 Q40 60, 55 72\" stroke=\"currentColor\" stroke-width=\"1.5\" fill=\"none\"></path></svg>",
  "explorerCar": "<svg viewBox=\"0 0 240 100\" fill=\"none\" class=\"w-full max-w-[300px] h-36 mx-auto text-[#E6E6E6] drop-shadow-[0_0_12px_rgba(249,116,21,0.35)]\"><circle cx=\"55\" cy=\"78\" r=\"16\" stroke=\"currentColor\" stroke-width=\"2\" fill=\"currentColor\" fill-opacity=\"0.05\"></circle><circle cx=\"55\" cy=\"78\" r=\"8\" stroke=\"currentColor\" stroke-width=\"1.5\" fill=\"none\"></circle><circle cx=\"185\" cy=\"78\" r=\"16\" stroke=\"currentColor\" stroke-width=\"2\" fill=\"currentColor\" fill-opacity=\"0.05\"></circle><circle cx=\"185\" cy=\"78\" r=\"8\" stroke=\"currentColor\" stroke-width=\"1.5\" fill=\"none\"></circle><path d=\"M30 62 L60 25 Q65 20, 75 20 L165 20 Q175 20, 180 25 L210 62 L220 62 Q225 62, 225 67 L225 72 Q225 77, 220 77 L20 77 Q15 77, 15 72 L15 67 Q15 62, 20 62 Z\" stroke=\"currentColor\" stroke-width=\"2\" fill=\"currentColor\" fill-opacity=\"0.08\"></path><path d=\"M65 58 L85 28 L155 28 L175 58 Z\" stroke=\"currentColor\" stroke-width=\"1\" fill=\"currentColor\" fill-opacity=\"0.04\"></path><line x1=\"120\" y1=\"28\" x2=\"120\" y2=\"58\" stroke=\"currentColor\" stroke-width=\"1\" opacity=\"0.5\"></line><rect x=\"208\" y=\"50\" width=\"14\" height=\"8\" rx=\"2\" stroke=\"currentColor\" stroke-width=\"1.5\" fill=\"currentColor\" fill-opacity=\"0.15\"></rect><rect x=\"18\" y=\"50\" width=\"14\" height=\"8\" rx=\"2\" stroke=\"currentColor\" stroke-width=\"1.5\" fill=\"currentColor\" fill-opacity=\"0.15\"></rect><line x1=\"105\" y1=\"48\" x2=\"118\" y2=\"48\" stroke=\"currentColor\" stroke-width=\"1.5\" stroke-linecap=\"round\"></line><line x1=\"210\" y1=\"64\" x2=\"210\" y2=\"72\" stroke=\"currentColor\" stroke-width=\"1\" opacity=\"0.3\"></line><line x1=\"214\" y1=\"64\" x2=\"214\" y2=\"72\" stroke=\"currentColor\" stroke-width=\"1\" opacity=\"0.3\"></line><line x1=\"218\" y1=\"64\" x2=\"218\" y2=\"72\" stroke=\"currentColor\" stroke-width=\"1\" opacity=\"0.3\"></line></svg>",
  "corridorMap": "<svg class=\"absolute top-0 left-0 w-full h-full opacity-[0.015]\" viewBox=\"0 0 800 600\" preserveAspectRatio=\"none\"><path d=\"M0 300 Q200 100 400 300 T800 250\" stroke=\"currentColor\" fill=\"none\" stroke-width=\"80\" stroke-linecap=\"round\" class=\"text-foreground\"></path></svg>",
  "highwayFooter": "<svg viewBox=\"0 0 1200 400\" preserveAspectRatio=\"none\" class=\"w-full max-w-[900px] h-24 mx-auto opacity-85\"><path d=\"M-50 200 Q150 100 300 200 T600 180 T900 220 T1250 200\" stroke=\"currentColor\" fill=\"none\" stroke-width=\"60\" stroke-linecap=\"round\" class=\"text-foreground\" pathLength=\"1\" stroke-dashoffset=\"0px\" stroke-dasharray=\"0px 1px\"></path><path d=\"M-50 200 Q150 100 300 200 T600 180 T900 220 T1250 200\" stroke=\"hsl(var(--primary))\" fill=\"none\" stroke-width=\"2\" stroke-dasharray=\"0px 1px\" opacity=\"0\" pathLength=\"1\" stroke-dashoffset=\"0px\"></path></svg>"
};

export const BRAND_LOGOS = [
  {
    "name": "Honda",
    "src": "/assets/honda.png",
    "id": "honda"
  },
  {
    "name": "Hyundai",
    "src": "/assets/hyundai.png",
    "id": "hyundai"
  },
  {
    "name": "Maruti Suzuki",
    "src": "/assets/maruti.png",
    "id": "maruti"
  },
  {
    "name": "Tata Motors",
    "src": "/assets/tata.png",
    "id": "tata"
  },
  {
    "name": "Mahindra",
    "src": "/assets/mahindra.png",
    "id": "mahindra"
  },
  {
    "name": "BMW",
    "src": "/assets/bmw.png",
    "id": "bmw"
  },
  {
    "name": "Mercedes-Benz",
    "src": "/assets/mercedes.png",
    "id": "mercedes"
  },
  {
    "name": "Yamaha",
    "src": "/assets/yamaha.png",
    "id": "yamaha"
  },
  {
    "name": "Royal Enfield",
    "src": "/assets/royalenfield.png",
    "id": "royalenfield"
  },
  {
    "name": "Bajaj",
    "src": "/assets/bajaj.png",
    "id": "bajaj"
  },
  {
    "name": "KTM",
    "src": "/assets/ktm.png",
    "id": "ktm"
  },
  {
    "name": "Kia",
    "src": "/assets/kia.png",
    "id": "kia"
  },
  {
    "name": "Ford",
    "src": "/assets/ford.png",
    "id": "ford"
  }
];

const HOURS_BADGE = '24/7';

export const HERO_SLIDES = [
  {
    src: '/assets/slide1.jpg',
    badge: '24/7 ON-SPOT BREAKDOWN & DOORSTEP SERVICE',
    title: 'Stuck on the Road in Bangalore? Mechanics Arrive in 30 Minutes',
    subtitle: 'Rapid emergency dispatch across HSR Layout, Sarjapur Road, Koramangala, Bellandur, Electronic City & BTM Layout for Bikes, Cars & Electric Vehicles.'
  },
  {
    src: '/assets/slide2.jpg',
    badge: 'CERTIFIED MULTI-BRAND MOBILE WORKSHOP',
    title: 'Transparent Doorstep Servicing at Home or Office Parking',
    subtitle: '50-point digital inspection, genuine OEM spare parts, OBD-II engine & EV diagnostics with zero surprise charges.'
  },
  {
    src: '/assets/slide3.jpg',
    badge: 'ELECTRIC SCOOTER & BIKE SPECIALISTS',
    title: 'Dedicated EV Repair Desk for Ola, Ather, TVS iQube, Chetak & Vida',
    subtitle: 'High-voltage battery health diagnostics, BLDC hub/mid-drive motor calibration, belt tensioning, and brake pad swaps.'
  }
];

export function Tilt3DCard({
  children,
  className = ''
}: {
  children: React.ReactNode;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [rot, setRot] = useState({ x: 0, y: 0, hover: false });

  const handleMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const m = (e.clientX - rect.left) / rect.width - 0.5;
    const x = (e.clientY - rect.top) / rect.height - 0.5;
    setRot({ x: Number((-x * 18).toFixed(2)), y: Number((m * 18).toFixed(2)), hover: true });
  };

  const handleLeave = () => setRot({ x: 0, y: 0, hover: false });

  return (
    <div
      ref={ref}
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
      style={{ perspective: '1000px', transformStyle: 'preserve-3d' }}
      className={`relative glass-card rounded-2xl p-6 md:p-8 overflow-hidden group transition-shadow duration-300 ${className}`}
    >
      <div
        className="absolute inset-0 pointer-events-none transition-opacity duration-500 rounded-2xl"
        style={{
          opacity: rot.hover ? 1 : 0,
          background: 'radial-gradient(circle at 50% 50%, rgba(238, 69, 43, 0.14), transparent 65%)'
        }}
      />
      <div
        className="transition-transform duration-200 ease-out"
        style={{
          transform: `rotateX(${rot.x}deg) rotateY(${rot.y}deg)`,
          transformStyle: 'preserve-3d'
        }}
      >
        {children}
      </div>
    </div>
  );
}

export function HeroCarousel3Slide({ onNavigate }: { onNavigate?: (path: string) => void }) {
  const [activeSlide, setActiveSlide] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setActiveSlide((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 15000);
    return () => clearInterval(timer);
  }, []);

  const slide = HERO_SLIDES[activeSlide];

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
    else if (onNavigate) onNavigate('/#' + id);
  };

  return (
    <div className="relative overflow-hidden bg-[#171717] min-h-[640px] flex flex-col justify-between">
      {/* R3_P1: 3 Full-Bleed Crossfading Background Layers (slide1/2/3.jpg) */}
      {HERO_SLIDES.map((s, idx) => (
        <div
          key={s.src}
          data-hero-bg-layer={idx}
          className="absolute inset-0 w-full h-full pointer-events-none transition-opacity duration-1000 ease-in-out z-0"
          style={{ opacity: activeSlide === idx ? 1 : 0 }}
        >
          <img
            data-poster={idx === 0 ? 'true' : undefined}
            src={s.src}
            alt={s.title}
            width={1280}
            height={720}
            data-asset-id={s.src.replace('/assets/', '').replace('.jpg', '')}
            className="w-full h-full object-cover object-center"
          />
          <div
            className="absolute inset-0"
            style={{ backgroundColor: 'rgba(23, 23, 23, 0.76)' }}
          />
          <div
            className="absolute inset-0"
            style={{
              background:
                'radial-gradient(ellipse at center, rgba(23,23,23,0.35) 20%, rgba(23,23,23,0.92) 82%)',
            }}
          />
        </div>
      ))}

      {/* Original 8 Speedlines + Driving SVG Vehicles in Background */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none z-0 opacity-30">
        <div
          className="absolute top-[18%] left-0 w-32 text-[#EE452B] animate-drive-car"
          dangerouslySetInnerHTML={{ __html: HARVESTED_SVGS.drivingCar }}
        />
        <div
          className="absolute top-[68%] right-0 w-24 text-[#F97415] animate-drive-bike"
          style={{ animationDirection: 'reverse' }}
          dangerouslySetInnerHTML={{ __html: HARVESTED_SVGS.drivingBike }}
        />
      </div>

      {/* Centered Hero Content Stack (1:1 Original Layout) */}
      <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 pt-14 pb-10 text-center flex flex-col items-center">
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#1F1F1F]/90 border border-[#EE452B]/40 text-[#F97415] text-xs font-semibold tracking-wide mb-5">
          <span className="w-2 h-2 rounded-full bg-[#EE452B] animate-ping" />
          {slide.badge}
        </div>
        <h1 className="font-heading text-3xl sm:text-5xl lg:text-6xl font-extrabold text-[#E6E6E6] leading-tight mb-4 max-w-4xl">
          Bike, Car &amp; Electric Bike Service in{' '}
          <span className="text-gradient">Bangalore</span>, At Your Doorstep
        </h1>
        <p className="text-[#E6E6E6] text-base md:text-xl font-semibold mb-2 max-w-2xl">
          {slide.title}
        </p>
        <p className="text-[#B3B3B3] text-sm md:text-base leading-relaxed mb-8 max-w-2xl">
          {slide.subtitle}
        </p>

        <div className="flex flex-wrap items-center justify-center gap-3.5 mb-8">
          <a
            href="tel:+919886919869"
            className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-gradient-to-r from-[#EE452B] to-[#F97415] text-white font-heading font-bold text-sm shadow-lg hover:opacity-95 transition"
          >
            🔧 Call Emergency: +91 98869 19869
          </a>
          <button
            type="button"
            data-booking-target="book-now"
            onClick={() => scrollToSection('book')}
            className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full border-2 border-[#EE452B] bg-[#1F1F1F]/85 text-[#E6E6E6] hover:bg-[#EE452B]/15 font-heading font-semibold text-sm transition"
          >
            📅 Book Now
          </button>
          <a
            href="https://wa.me/919886919869?text=Hi%20Mr%20Red%20OSB%2C%20I%20need%20vehicle%20assistance%20in%20Bangalore"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full glass-card-hover text-[#E6E6E6] font-heading font-semibold text-sm"
          >
            Instant WhatsApp Estimate
          </a>
        </div>

        {/* Slide Indicator Dots */}
        <div className="flex items-center justify-center gap-2 mb-8">
          {HERO_SLIDES.map((s, idx) => (
            <button
              key={s.src}
              type="button"
              aria-label={`Slide ${idx + 1}`}
              onClick={() => setActiveSlide(idx)}
              className={`h-2.5 rounded-full transition-all ${
                activeSlide === idx ? 'w-8 bg-[#EE452B]' : 'w-2.5 bg-white/40 hover:bg-white/70'
              }`}
            />
          ))}
        </div>

        {/* Static Non-Zero Counter Ledger */}
        <div className="w-full max-w-4xl grid grid-cols-2 sm:grid-cols-4 gap-3 pt-5 border-t border-[#333333]/80">
          <div className="glass-card rounded-xl p-3.5 text-center">
            <div data-stat="response-time" className="font-heading text-2xl sm:text-3xl font-extrabold text-[#EE452B]">30 min</div>
            <div className="text-xs text-[#B3B3B3] mt-0.5">Avg. Response Time</div>
          </div>
          <div className="glass-card rounded-xl p-3.5 text-center">
            <div data-stat="vehicles-serviced" className="font-heading text-2xl sm:text-3xl font-extrabold text-[#F97415]">500+</div>
            <div className="text-xs text-[#B3B3B3] mt-0.5">Expert Mechanics</div>
          </div>
          <div className="glass-card rounded-xl p-3.5 text-center">
            <div data-stat="expert-mechanics" className="font-heading text-2xl sm:text-3xl font-extrabold text-[#EE452B]">50+</div>
            <div className="text-xs text-[#B3B3B3] mt-0.5">Service Locations</div>
          </div>
          <div className="glass-card rounded-xl p-3.5 text-center">
            <div data-stat="satisfaction" className="font-heading text-2xl sm:text-3xl font-extrabold text-[#F97415]">99%</div>
            <div className="text-xs text-[#B3B3B3] mt-0.5">Customer Satisfaction</div>
          </div>
        </div>
      </div>

      {/* Original Animated Road-Dash Bottom Strip */}
      <div className="relative z-10 h-6 bg-[#121212]/90 border-t border-[#333333] overflow-hidden flex items-center">
        <div className="flex gap-6 animate-road-dash w-[200%]">
          {Array.from({ length: 40 }).map((_, i) => (
            <div key={i} className="w-6 h-[2px] bg-[#F97415]/50 flex-shrink-0" />
          ))}
        </div>
      </div>
    </div>
  );
}

const BIKE_ZONES = [
  { id: 'engine', x: '48%', y: '58%', title: 'Engine & Clutch Overhaul', desc: 'Complete synthetic oil service, clutch plate overhaul & valve tuning at your doorstep.' },
  { id: 'brakes', x: '77%', y: '68%', title: 'Disc Brakes & Dual ABS', desc: 'Ceramic/sintered pad swap, hydraulic bleeding & wheel speed sensor calibration.' },
  { id: 'battery', x: '44%', y: '38%', title: '12V Battery & EV Lithium Pack', desc: 'Instant jumpstart, AGM battery replacement, stator coil & EV BMS thermal check.' },
  { id: 'tyres', x: '22%', y: '68%', title: 'Tubeless Puncture & Drive Chain', desc: 'On-spot mushroom plug puncture fix, laser chain alignment & sprocket kit service.' }
];

const CAR_ZONES = [
  { id: 'engine', x: '22%', y: '55%', title: 'OBD-II Engine & ECU Diagnostics', desc: 'Live fault-code scanning, injector service, spark plugs, coolant & periodic maintenance.' },
  { id: 'battery', x: '32%', y: '45%', title: '24/7 Jumpstart & Alternator', desc: 'On-spot dead battery jumpstart, Amaron/Exide doorstep replacement & charging test.' },
  { id: 'brakes', x: '78%', y: '70%', title: 'Brake Rotors, Pads & Suspension', desc: 'Front/rear pad swap, DOT-4 fluid flush, struts, lower arms & steering care.' },
  { id: 'ac', x: '52%', y: '38%', title: 'AC Cooling, Clutch & Breakdown', desc: 'Cabin AC gas recharge, hydraulic clutch bleeding & 24/7 emergency roadside recovery.' }
];

export function Interactive3DVehicleExplorer() {
  const [activeBikeZone, setActiveBikeZone] = useState(0);
  const [activeCarZone, setActiveCarZone] = useState(0);

  return (
    <div data-component="Interactive3DVehicleExplorer" className="py-4 max-w-5xl mx-auto">
      <div className="text-center mb-8">
        <span data-sandbox-badge="true" className="inline-block text-xs uppercase tracking-[0.2em] text-[#F97415] px-3 py-1 rounded-full border border-[#F97415]/40 bg-[#1F1F1F] mb-2 font-bold">{"Interactive Estimate \u2014 Sample Data"}</span>
        <h2 className="font-heading text-3xl md:text-4xl font-extrabold text-[#E6E6E6] mb-3">
          Explore Our Service Areas
        </h2>
        <p className="text-[#808080] max-w-lg mx-auto text-sm md:text-base">
          Hover over the vehicles to discover the services we offer. Move your mouse for a 3D perspective effect.
        </p>
      </div>

      <div
        id="explorer-3d-stage"
        data-explorer-grid="true"
        className="grid grid-cols-1 md:grid-cols-2 gap-6 items-stretch"
      >
        <Tilt3DCard>
          <h3 className="font-heading text-2xl font-bold text-[#E6E6E6] text-center mb-1">Bike Services</h3>
          <p className="text-xs text-[#808080] text-center mb-4">Interactive — move mouse &amp; click glowing pins on the bike</p>
          <div className="relative w-full h-44 flex items-center justify-center bg-[#141414] rounded-xl border border-[#333333] p-4 mb-4 overflow-hidden">
            <div
              className="w-full max-w-[270px] h-36 flex items-center justify-center"
              dangerouslySetInnerHTML={{ __html: HARVESTED_SVGS.explorerBike }}
            />
            {BIKE_ZONES.map((z, idx) => (
              <button
                key={z.id}
                type="button"
                aria-label={z.title}
                data-mutates-state="true"
                onMouseEnter={() => setActiveBikeZone(idx)}
                onClick={() => setActiveBikeZone(idx)}
                style={{ left: z.x, top: z.y }}
                className={`-translate-x-1/2 -translate-y-1/2 absolute w-6 h-6 rounded-full flex items-center justify-center transition-transform ${
                  activeBikeZone === idx ? 'scale-125 bg-[#EE452B] text-white shadow-[0_0_14px_#EE452B]' : 'bg-[#F97415]/80 text-white hover:scale-110'
                }`}
              >
                <span className="w-2 h-2 rounded-full bg-white animate-ping absolute" />
                <span className="w-2 h-2 rounded-full bg-white relative" />
              </button>
            ))}
          </div>
          <div className="grid grid-cols-2 gap-2 mb-3">
            {BIKE_ZONES.map((z, idx) => (
              <button
                key={z.id}
                type="button"
                data-mutates-state="true"
                onMouseEnter={() => setActiveBikeZone(idx)}
                onClick={() => setActiveBikeZone(idx)}
                className={`text-left p-2 rounded-xl border text-xs font-heading font-semibold transition ${
                  activeBikeZone === idx
                    ? 'bg-[#EE452B]/20 border-[#EE452B] text-[#E6E6E6]'
                    : 'bg-[#171717] border-[#333333] text-[#808080] hover:text-[#E6E6E6]'
                }`}
              >
                {z.title}
              </button>
            ))}
          </div>
          <div className="p-3.5 rounded-xl bg-[#171717] border border-[#EE452B]/30">
            <div className="font-heading font-bold text-sm text-[#F97415] mb-1">{BIKE_ZONES[activeBikeZone].title}</div>
            <p className="text-xs text-[#E6E6E6]/85 leading-relaxed">{BIKE_ZONES[activeBikeZone].desc}</p>
          </div>
        </Tilt3DCard>

        <Tilt3DCard>
          <h3 className="font-heading text-2xl font-bold text-[#E6E6E6] text-center mb-1">Car Services</h3>
          <p className="text-xs text-[#808080] text-center mb-4">Hover over service areas to explore</p>
          <div className="relative w-full h-44 flex items-center justify-center bg-[#141414] rounded-xl border border-[#333333] p-4 mb-4 overflow-hidden">
            <div
              className="w-full max-w-[290px] h-36 flex items-center justify-center"
              dangerouslySetInnerHTML={{ __html: HARVESTED_SVGS.explorerCar }}
            />
            {CAR_ZONES.map((z, idx) => (
              <button
                key={z.id}
                type="button"
                aria-label={z.title}
                data-mutates-state="true"
                onMouseEnter={() => setActiveCarZone(idx)}
                onClick={() => setActiveCarZone(idx)}
                style={{ left: z.x, top: z.y }}
                className={`-translate-x-1/2 -translate-y-1/2 absolute w-6 h-6 rounded-full flex items-center justify-center transition-transform ${
                  activeCarZone === idx ? 'scale-125 bg-[#EE452B] text-white shadow-[0_0_14px_#EE452B]' : 'bg-[#F97415]/80 text-white hover:scale-110'
                }`}
              >
                <span className="w-2 h-2 rounded-full bg-white animate-ping absolute" />
                <span className="w-2 h-2 rounded-full bg-white relative" />
              </button>
            ))}
          </div>
          <div className="grid grid-cols-2 gap-2 mb-3">
            {CAR_ZONES.map((z, idx) => (
              <button
                key={z.id}
                type="button"
                data-mutates-state="true"
                onMouseEnter={() => setActiveCarZone(idx)}
                onClick={() => setActiveCarZone(idx)}
                className={`text-left p-2 rounded-xl border text-xs font-heading font-semibold transition ${
                  activeCarZone === idx
                    ? 'bg-[#EE452B]/20 border-[#EE452B] text-[#E6E6E6]'
                    : 'bg-[#171717] border-[#333333] text-[#808080] hover:text-[#E6E6E6]'
                }`}
              >
                {z.title}
              </button>
            ))}
          </div>
          <div className="p-3.5 rounded-xl bg-[#171717] border border-[#F97415]/30">
            <div className="font-heading font-bold text-sm text-[#F97415] mb-1">{CAR_ZONES[activeCarZone].title}</div>
            <p className="text-xs text-[#E6E6E6]/85 leading-relaxed">{CAR_ZONES[activeCarZone].desc}</p>
          </div>
        </Tilt3DCard>
      </div>
    </div>
  );
}

export function EmergencyCautionBanner() {
  return (
    <div className="relative rounded-2xl overflow-hidden glass-card border border-[#EE452B]/40 p-6 md:p-8 my-8 text-center">
      <div
        className="absolute top-0 left-0 right-0 h-2"
        style={{
          background: 'repeating-linear-gradient(135deg, #F97415 0, #F97415 10px, transparent 10px, transparent 20px)'
        }}
      />
      <div className="w-16 h-16 rounded-full bg-[#EE452B]/15 flex items-center justify-center mx-auto mb-4 relative">
        <div className="absolute inset-0 rounded-full bg-[#EE452B]/20 animate-pulse-ring" />
        <span className="font-heading font-extrabold text-[#EE452B] text-lg">SOS</span>
      </div>
      <h2 className="font-heading text-2xl md:text-4xl font-extrabold text-[#E6E6E6] mb-3">
        Stuck on the Road in Bangalore?
      </h2>
      <p className="text-[#808080] text-sm md:text-base max-w-xl mx-auto mb-6">
        {HOURS_BADGE} On-Spot Breakdown Dispatch across HSR Layout, Sarjapur Road, Koramangala, Bellandur, Electronic City &amp; BTM Layout. Average arrival in 30 min.
      </p>
      <div className="flex flex-wrap justify-center gap-3">
        <a
          href="tel:+919886919869"
          className="px-6 py-3 rounded-xl bg-gradient-to-r from-[#EE452B] to-[#F97415] text-white font-heading font-bold text-sm shadow-lg"
        >
          Call Emergency Now: +91 98869 19869
        </a>
        <a
          href="https://wa.me/919886919869?text=Emergency%20Breakdown%20Assistance%20Needed"
          target="_blank"
          rel="noopener noreferrer"
          className="px-6 py-3 rounded-xl glass-card-hover text-[#E6E6E6] font-heading font-semibold text-sm"
        >
          Share Live Location on WhatsApp
        </a>
      </div>
    </div>
  );
}

export function InfiniteBrandMarquee() {
  return (
    <div className="glass-card rounded-2xl p-6 border border-[#333333] overflow-hidden">
      <div className="text-center mb-5">
        <span className="text-xs font-bold uppercase tracking-widest text-[#F97415]">
          Brands We Service Across Two-Wheelers, Electric Vehicles &amp; Four-Wheelers
        </span>
      </div>
      <div className="grid grid-cols-2 sm:grid-cols-4 md:grid-cols-7 gap-3 items-center">
        {BRAND_LOGOS.map((b) => (
          <div
            key={b.id}
            className="flex flex-col items-center justify-center p-3 rounded-xl bg-[#171717] border border-[#333333] hover:border-[#EE452B]/60 transition"
          >
            <img
              src={b.src}
              alt={`${b.name} service in Bangalore`}
              data-asset-id={b.id}
              className="h-10 w-auto max-w-[100px] object-contain mb-1.5"
            />
            <span className="text-[11px] text-[#E6E6E6]/80 font-medium text-center">{b.name}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

export function DomainStageBanner({
  src,
  badge,
  title,
  subtitle
}: {
  src: string;
  badge: string;
  title: string;
  subtitle: string;
}) {
  return (
    <div className="glass-card rounded-2xl overflow-hidden border border-[#333333] mb-8">
      <div className="grid grid-cols-1 lg:grid-cols-12 items-center">
        <div className="lg:col-span-6 p-6 md:p-8">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#EE452B]/15 border border-[#EE452B]/40 text-[#F97415] text-xs font-bold mb-3">
            {badge}
          </div>
          <h2 className="font-heading text-2xl md:text-3xl font-extrabold text-[#E6E6E6] mb-3">{title}</h2>
          <p className="text-[#808080] text-sm md:text-base leading-relaxed mb-5">{subtitle}</p>
          <div className="flex flex-wrap gap-3">
            <a
              href="tel:+919886919869"
              className="px-5 py-2.5 rounded-xl bg-gradient-to-r from-[#EE452B] to-[#F97415] text-white font-heading font-bold text-xs"
            >
              Call {HOURS_BADGE} Dispatch: +91 98869 19869
            </a>
            <a
              href="https://wa.me/919886919869"
              target="_blank"
              rel="noopener noreferrer"
              className="px-5 py-2.5 rounded-xl border border-[#333333] bg-[#171717] text-[#E6E6E6] hover:border-[#F97415] font-heading font-semibold text-xs"
            >
              WhatsApp Live Mechanic
            </a>
          </div>
        </div>
        <div className="lg:col-span-6 bg-[#121212] p-3">
          <img
            src={src}
            alt={title}
            data-asset-id={src.replace('/assets/', '').replace(/\.(svg|jpg|png)$/, '')}
            className="w-full h-auto rounded-xl border border-[#333333] object-cover"
          />
        </div>
      </div>
    </div>
  );
}

export function AnimatedHighwayFooter() {
  return (
    <div className="relative w-full bg-[#121212] border-t border-[#333333] overflow-hidden">
      <div
        className="w-full max-h-36 overflow-hidden opacity-85 flex items-center justify-center"
        dangerouslySetInnerHTML={{ __html: HARVESTED_SVGS.highwayFooter }}
      />
    </div>
  );
}

export function FloatingDispatchDock() {
  const [gpsStatus, setGpsStatus] = useState<string>('');

  const handleShareGps = () => {
    if (!navigator.geolocation) {
      window.open('https://wa.me/919886919869?text=Emergency%20Breakdown%20Assistance%20Needed', '_blank');
      return;
    }
    setGpsStatus('Locating...');
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        setGpsStatus('');
        const mapsUrl = `https://www.google.com/maps?q=${pos.coords.latitude},${pos.coords.longitude}`;
        const msg = `Emergency Breakdown! My live GPS coordinates: ${mapsUrl}`;
        window.open(`https://wa.me/919886919869?text=${encodeURIComponent(msg)}`, '_blank');
      },
      () => {
        setGpsStatus('');
        window.open('https://wa.me/919886919869?text=Emergency%20Breakdown%20Assistance%20Needed', '_blank');
      }
    );
  };

  return (
    <div className="fixed bottom-5 right-5 z-40 flex flex-col gap-2.5">
      <button
        type="button"
        onClick={handleShareGps}
        className="px-4 py-2.5 rounded-full glass-card border border-[#F97415]/50 text-xs font-heading font-bold text-[#E6E6E6] hover:border-[#EE452B] shadow-lg"
      >
        {gpsStatus || 'Share Breakdown GPS'}
      </button>
      <a
        href="https://wa.me/919886919869?text=Hi%20Mr%20Red%20OSB%2C%20I%20need%20doorstep%20service"
        target="_blank"
        rel="noopener noreferrer"
        className="px-4 py-2.5 rounded-full bg-[#25D366] text-[#171717] text-xs font-heading font-extrabold shadow-lg text-center"
      >
        WhatsApp Dispatch
      </a>
      <a
        href="tel:+919886919869"
        className="px-4 py-2.5 rounded-full bg-gradient-to-r from-[#EE452B] to-[#F97415] text-white text-xs font-heading font-extrabold shadow-lg text-center"
      >
        SOS Call {HOURS_BADGE}
      </a>
    </div>
  );
}
