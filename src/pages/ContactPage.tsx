import { useState, useMemo } from 'react';
import { motion } from 'motion/react';
import { MapPin, Phone, Mail, Clock, ShieldCheck, Landmark, Compass, Car, Map, Info } from 'lucide-react';
import InquiryForm from '../components/InquiryForm';

interface ContactPageProps {
  preFilledRoomType?: string;
  onNavigateHome: () => void;
}

export default function ContactPage({ preFilledRoomType }: ContactPageProps) {
  // Travel destination selection state for simulator
  const [startPoint, setStartPoint] = useState<'airport' | 'lumbini' | 'border'>('airport');

  const destinations = {
    airport: {
      name: 'Gautam Buddha International Airport (BHA)',
      distance: '6.2 km',
      time: '12 mins driving time',
      route: 'Siddhartha Highway (Northbound)',
      advice: 'Direct flat highway route. We highly recommend utilizing our complimentary private sedan airport shuttle to ensure immediate, secure check-in without local taxi negotiations.',
    },
    lumbini: {
      name: 'Lumbini Sacred Garden (Maya Devi Temple)',
      distance: '18.4 km',
      time: '28 mins driving time',
      route: 'Lumbini Road (Westbound)',
      advice: 'Clean flat asphalt route leading direct to the peace park. Best traversed in morning hours (08:00 AM) to experience the tranquil reflection of the monastic zones before midday peak heat.',
    },
    border: {
      name: 'Sonauli Nepal-India Crossing Gate',
      distance: '4.1 km',
      time: '8 mins driving time',
      route: 'Siddhartha Highway (Southbound)',
      advice: 'High-density commercial thoroughfare. Check visa/permit clearance parameters at immigration checkpoints beforehand. Recommend transiting between 07:00 AM and 05:00 PM.',
    },
  };

  const activeDest = useMemo(() => {
    return destinations[startPoint];
  }, [startPoint]);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.5 }}
      className="pt-20"
    >
      {/* 1. Header Hero Banner */}
      <div className="relative h-[320px] w-full flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img
            alt="Reception Room"
            className="w-full h-full object-cover"
            src="https://lh3.googleusercontent.com/aida/AP1WRLtd9u_O-rEKvpIk7Huu7TsDgwafQT_SnMBpr9D1hUU6k_rVI_cwUUHTkUt9E2uq3nXv9Gletp5yYsEvRafRiPvNRP34Se_r9VJVyF0OkuBOFo_FOGR492i5dc_b0_NHI5k5aAQsSWmNKSjPMLbTBHWLi63UpMl5I5LxbQNM_tal5Zua2gG-T4kzuIna_1L41ZdAkuOseAAhDx9-78DcQ4pmBtzzVJkaR9BOi6dL8CHf2NaEKZDK62magD-"
          />
          <div className="absolute inset-0 bg-[#0f172a]/85 backdrop-blur-sm"></div>
        </div>
        <div className="relative z-10 text-center text-white px-5 max-w-3xl">
          <span className="text-secondary font-headline text-xs font-bold tracking-[0.4em] uppercase mb-4 block">
            SACRED GATEWAYS
          </span>
          <h1 className="font-headline text-4xl md:text-5xl font-black mb-4">
            Connect With Us
          </h1>
          <p className="font-body text-slate-300 text-sm md:text-base leading-relaxed">
            Our guest relations counselors and travel assistance officers are available around the clock to support your sacred journey.
          </p>
        </div>
      </div>

      {/* 2. Unified Contact Page Info & Distance Simulator */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-5 md:px-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-start">
            
            {/* Left Block: Core Specs, Hours & Travel Simulator */}
            <div className="lg:col-span-6 space-y-12">
              
              {/* Context intro */}
              <div>
                <span className="text-secondary font-headline text-xs font-bold tracking-[0.2em] uppercase block mb-1">
                  OUR HAVEN DETAILS
                </span>
                <h3 className="font-headline text-3xl font-black text-primary">
                  Siddharthanagar Headquarters
                </h3>
                <p className="font-body text-slate-500 text-sm mt-3 leading-relaxed">
                  Luxe Bhairahawa stands beautifully within the principal residential belt of Siddharthanagar-08, serving as your absolute quiet refuge away from dust and city cacophony.
                </p>
              </div>

              {/* Business operating rules */}
              <div className="bg-slate-50 p-6 rounded-2xl border border-slate-150 space-y-4">
                <h4 className="font-headline font-bold text-xs text-primary uppercase tracking-[0.1em] flex items-center gap-2">
                  <Clock className="w-4 h-4 text-secondary" /> ARRIVAL &amp; POLICY PROTOCOLS
                </h4>
                
                <div className="grid grid-cols-2 gap-4 text-xs font-body">
                  <div className="bg-white p-4 rounded-xl border border-slate-200/50">
                    <span className="block font-bold text-slate-400 text-[10px] uppercase">CHECK-IN POLICY</span>
                    <span className="block font-headline text-primary font-bold text-sm mt-0.5">14:00 PM Onwards</span>
                    <span className="text-[10px] text-slate-400 block mt-1">Early arrival slots are subject to suite availability.</span>
                  </div>
                  <div className="bg-white p-4 rounded-xl border border-slate-200/50">
                    <span className="block font-bold text-slate-400 text-[10px] uppercase">CHECK-OUT POLICY</span>
                    <span className="block font-headline text-primary font-bold text-sm mt-0.5">12:00 PM Noon</span>
                    <span className="text-[10px] text-slate-400 block mt-1">Late checkouts subject to nominal hourly tariffs.</span>
                  </div>
                </div>

                <div className="flex gap-2.5 items-start text-[11px] text-slate-500 bg-white p-3.5 rounded-xl border border-slate-200/50">
                  <Info className="w-4 h-4 text-secondary shrink-0 mt-0.5" />
                  <span>Valid government passport or official national identity card along with reservation receipts are strictly required upon arrival at our lobby desk.</span>
                </div>
              </div>

              {/* HIGH CRAFTSMANSHIP TRAVEL PROXIMITY CALCULATOR */}
              <div className="space-y-6">
                <div>
                  <span className="text-secondary font-headline text-xs font-bold tracking-[0.2em] uppercase block mb-1">
                    WAYPOINT CALCULATOR
                  </span>
                  <h3 className="font-headline text-2xl font-bold text-primary">
                    Interactive Local Transit Simulator
                  </h3>
                  <p className="font-body text-slate-500 text-xs mt-1">
                    Select a key tourism waypoint to map distances, driving parameters, and secure regional transit recommendations.
                  </p>
                </div>

                {/* Switcher tabs */}
                <div className="grid grid-cols-3 gap-2 bg-slate-50 p-1.5 rounded-xl border border-slate-150">
                  <button
                    onClick={() => setStartPoint('airport')}
                    className={`py-2 px-3 rounded-lg font-headline text-[10px] font-bold tracking-wider uppercase transition-colors cursor-pointer ${
                      startPoint === 'airport' ? 'bg-primary text-secondary shadow' : 'text-slate-500 hover:bg-white/50'
                    }`}
                  >
                    Airport Runway
                  </button>
                  <button
                    onClick={() => setStartPoint('lumbini')}
                    className={`py-2 px-3 rounded-lg font-headline text-[10px] font-bold tracking-wider uppercase transition-colors cursor-pointer ${
                      startPoint === 'lumbini' ? 'bg-primary text-secondary shadow' : 'text-slate-500 hover:bg-white/50'
                    }`}
                  >
                    Lumbini Temple
                  </button>
                  <button
                    onClick={() => setStartPoint('border')}
                    className={`py-2 px-3 rounded-lg font-headline text-[10px] font-bold tracking-wider uppercase transition-colors cursor-pointer ${
                      startPoint === 'border' ? 'bg-primary text-secondary shadow' : 'text-slate-500 hover:bg-white/50'
                    }`}
                  >
                    Sonauli Border
                  </button>
                </div>

                {/* Highlight output cards */}
                <div className="bg-slate-50 rounded-2xl p-6 border border-slate-150 space-y-6">
                  <div className="flex justify-between items-center bg-white p-4 rounded-xl border border-slate-200/50">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 bg-secondary/10 rounded-lg flex items-center justify-center shrink-0">
                        <Compass className="w-5 h-5 text-secondary" />
                      </div>
                      <div>
                        <span className="text-[10px] uppercase font-bold text-slate-400 block">DESTINATION POINT</span>
                        <span className="font-headline text-xs font-bold text-primary">{activeDest.name}</span>
                      </div>
                    </div>
                  </div>

                  {/* Distance/Time grid */}
                  <div className="grid grid-cols-2 gap-4">
                    <div className="bg-white p-4 rounded-xl border border-slate-200/50">
                      <span className="text-[10px] text-slate-400 uppercase font-medium">ESTIMATED RANGE</span>
                      <span className="block font-headline text-lg font-black text-secondary leading-tight mt-1">{activeDest.distance}</span>
                    </div>
                    <div className="bg-white p-4 rounded-xl border border-slate-200/50">
                      <span className="text-[10px] text-slate-400 uppercase font-medium">TRAVEL RATE TIME</span>
                      <span className="block font-headline text-lg font-black text-secondary leading-tight mt-1">{activeDest.time}</span>
                    </div>
                  </div>

                  {/* Advice description box */}
                  <div className="bg-white p-4.5 rounded-xl border border-slate-200/50 space-y-2">
                    <div className="flex items-center gap-2 text-primary font-headline font-bold text-xs">
                      <Car className="w-4.5 h-4.5 text-secondary" /> ROUTING VIA: {activeDest.route}
                    </div>
                    <p className="font-body text-xs text-slate-500 leading-relaxed">
                      {activeDest.advice}
                    </p>
                  </div>
                </div>
              </div>

            </div>

            {/* Right Block: Pure Styled Visual Map Mockup */}
            <div className="lg:col-span-6 h-[560px] relative rounded-3xl overflow-hidden border border-slate-150 shadow-2xl group">
              {/* Embedded luxury styled schematic map with key points */}
              <div className="absolute inset-0 bg-slate-50 flex flex-col justify-between p-8 z-0">
                
                {/* SVG Schematic Blueprint map drawing */}
                <div className="absolute inset-0 pointer-events-none opacity-20">
                  <svg className="w-full h-full" xmlns="http://www.w3.org/2000/svg">
                    <defs>
                      <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
                        <path d="M 40 0 L 0 0 0 40" fill="none" stroke="#0f172a" strokeWidth="0.5" />
                      </pattern>
                    </defs>
                    <rect width="100%" height="100%" fill="url(#grid)" />
                    {/* Routes */}
                    <path d="M 100 100 Q 250 150 400 200 T 700 450" fill="none" stroke="#d4a017" strokeWidth="4" strokeDasharray="8 4" />
                    <path d="M 50 450 Q 300 350 400 200 T 600 50" fill="none" stroke="#0f172a" strokeWidth="2" />
                    {/* Ring circles */}
                    <circle cx="400" cy="200" r="100" fill="none" stroke="#d4a017" strokeWidth="1" strokeDasharray="2 3" />
                    <circle cx="400" cy="200" r="180" fill="none" stroke="#0f172a" strokeWidth="0.5" strokeDasharray="3 5" />
                  </svg>
                </div>

                {/* Map Floating UI HUD cards */}
                <div className="relative z-10 flex flex-col justify-between h-full pointer-events-auto">
                  {/* Map Header */}
                  <div className="bg-white/95 backdrop-blur-md p-4 rounded-xl border border-slate-200/60 shadow-lg flex justify-between items-center">
                    <div>
                      <span className="text-[10px] uppercase font-bold tracking-widest text-secondary block">GEOGRAPHICAL HQ</span>
                      <h4 className="font-headline font-black text-sm text-primary">Siddharthanagar Waypoint Map</h4>
                    </div>
                    <Map className="w-5 h-5 text-secondary" />
                  </div>

                  {/* Centered Target PIN Indicator (representing Luxe) */}
                  <div className="self-center flex flex-col items-center gap-1.5 my-auto animate-bounce pb-16">
                    <div className="w-12 h-12 bg-primary text-secondary rounded-full border-2 border-secondary shadow-xl flex items-center justify-center relative">
                      <Landmark className="w-5 h-5" />
                      <span className="absolute -top-1 -right-1 w-3.5 h-3.5 bg-secondary rounded-full border border-primary animate-ping"></span>
                    </div>
                    <div className="bg-primary/95 backdrop-blur-sm text-secondary text-[10px] font-headline font-black tracking-widest px-3 py-1 rounded-md shadow-md border border-secondary/20">
                      LUXE HOTEL HQ
                    </div>
                  </div>

                  {/* Footnotes Coordinates */}
                  <div className="bg-primary text-white p-5 rounded-2xl border border-white/5 space-y-2 max-w-sm">
                    <span className="text-[9px] uppercase font-bold tracking-widest text-secondary block">GPS METRICS COUPLING</span>
                    <p className="font-body text-[11px] text-slate-300 leading-normal">
                      Latitude 27.5028° N, Longitude 83.4474° E.<br />
                      Altitude standard 105m. Ground clearance stable.
                    </p>
                    <div className="flex gap-2 text-[10px] font-bold text-secondary font-headline">
                      <span>• Airport Shuttle active</span>
                      <span>• Border pickup active</span>
                    </div>
                  </div>
                </div>

              </div>
            </div>

          </div>
        </div>
      </section>

      {/* 3. Embedded Inquiry Form components wrapper */}
      <div className="bg-slate-50 border-t border-slate-100">
        <div className="max-w-7xl mx-auto py-10">
          <div className="text-center max-w-xl mx-auto px-5">
            <span className="text-secondary font-headline text-xs font-bold tracking-[0.4em] uppercase block mb-3">
              YOUR PERSONAL SPACE CORNER
            </span>
            <h2 className="font-headline text-3xl font-black text-primary">
              Book Your Sacred Comfort
            </h2>
            <p className="font-body text-slate-500 text-xs mt-3 leading-relaxed">
              We answer each incoming inquiry message in under 1 hour with tailored price proposals. No payment cards required to register an inquiry today.
            </p>
          </div>
        </div>
        <InquiryForm preFilledRoomType={preFilledRoomType} />
      </div>
    </motion.div>
  );
}
