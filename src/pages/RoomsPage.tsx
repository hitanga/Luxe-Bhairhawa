import { useState, useMemo } from 'react';
import { motion } from 'motion/react';
import { ROOMS_DATA } from '../data';
import { Wifi, Wind, Tv, Utensils, Zap, Users, Shield, Compass, Check, ArrowRight } from 'lucide-react';

interface RoomsPageProps {
  onSelectInquire: (roomName: string, notes?: string) => void;
}

export default function RoomsPage({ onSelectInquire }: RoomsPageProps) {
  const [priceFilter, setPriceFilter] = useState<'all' | 'under100' | 'above100'>('all');
  const [selectedRoomId, setSelectedRoomId] = useState<string>('deluxe-premium');
  const [activeGalleryIndex, setActiveGalleryIndex] = useState<number>(0);

  // Custom stay configurations (Addon selections)
  const [vipPickup, setVipPickup] = useState(false);
  const [ayurvedicSpa, setAyurvedicSpa] = useState(false);
  const [pillowMenu, setPillowMenu] = useState(false);
  const [highFloor, setHighFloor] = useState(false);

  // Filtered rooms list
  const filteredRooms = useMemo(() => {
    return ROOMS_DATA.filter((room) => {
      if (priceFilter === 'under100') return room.startingPrice < 100;
      if (priceFilter === 'above100') return room.startingPrice >= 100;
      return true;
    });
  }, [priceFilter]);

  // Active highlighted suite
  const activeRoom = useMemo(() => {
    return ROOMS_DATA.find((r) => r.id === selectedRoomId) || ROOMS_DATA[1];
  }, [selectedRoomId]);

  // Calculate customized rate estimate
  const estimatedTotal = useMemo(() => {
    let base = activeRoom.startingPrice;
    if (vipPickup) base += 15;
    if (ayurvedicSpa) base += 25;
    if (pillowMenu) base += 5;
    return base;
  }, [activeRoom, vipPickup, ayurvedicSpa, pillowMenu]);

  // Format add-ons into special requests string for the booking form
  const handleProceedBook = () => {
    const adds: string[] = [];
    if (vipPickup) adds.push('VIP Airport Pick-up (+$15)');
    if (ayurvedicSpa) adds.push('Ayurvedic Spa Treatment (+$25)');
    if (pillowMenu) adds.push('Custom Pillow Menu (+$5)');
    if (highFloor) adds.push('High floor quiet zone requested (Free)');

    const customNotes = adds.length > 0 
      ? `Selected Extras: ${adds.join(', ')}.` 
      : 'No dynamic extras checked during catalog browse.';

    onSelectInquire(activeRoom.name, customNotes);
  };

  const renderIcon = (iconName: string) => {
    switch (iconName) {
      case 'wifi':
        return <Wifi className="w-4 h-4 text-secondary" />;
      case 'wind':
        return <Wind className="w-4 h-4 text-secondary" />;
      case 'tv':
        return <Tv className="w-4 h-4 text-secondary" />;
      case 'kitchen':
        return <Utensils className="w-4 h-4 text-secondary" />;
      default:
        return <Wifi className="w-4 h-4 text-secondary" />;
    }
  };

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
            alt="Suites Layout Header"
            className="w-full h-full object-cover"
            src="https://lh3.googleusercontent.com/aida/AP1WRLv5BCyQjoc1tyo3Y6KwaP24h1a_7WS1UDSwHCt3XgikfDRVrmwbXxP_O5IVDEhqZRG5tnAMavfUKCaXBjGGVPhlInfVQ8ZYZAT-FXoQCHgjvmVvIQvfH26juZJbHfZOXx61efS5Ycn0EU1uMFONFEVwmZO68i83ybLR334RHvidT-d01pVB0ZwKnKx9DD4L2ljIULXWsZUgtrgIqgxeV8b8Bo94vgb6yCq1XwhvqGFlPpZMRF08664T__bs"
          />
          <div className="absolute inset-0 bg-[#0f172a]/85 backdrop-blur-sm"></div>
        </div>
        <div className="relative z-10 text-center text-white px-5 max-w-3xl">
          <span className="text-secondary font-headline text-xs font-bold tracking-[0.4em] uppercase mb-4 block">
            LUXURY CHAMBERS
          </span>
          <h1 className="font-headline text-4xl md:text-5xl font-black mb-4">
            Our Luxury Sanctuaries
          </h1>
          <p className="font-body text-slate-300 text-sm md:text-base leading-relaxed">
            Uncompromising sound dampening, custom-forged Nepalese timber details, and spacious lounge sections.
          </p>
        </div>
      </div>

      {/* 2. Interactive Catalog Layout */}
      <section className="py-24 bg-slate-50">
        <div className="max-w-7xl mx-auto px-5 md:px-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-start">
            
            {/* Left Column (Catalog Index & filter options) */}
            <div className="lg:col-span-4 flex flex-col gap-10 lg:sticky lg:top-28">
              
              {/* Category Filter */}
              <div className="bg-white rounded-2xl p-6 border border-slate-150 shadow-sm space-y-6">
                <div>
                  <h4 className="font-headline font-bold text-sm text-primary uppercase tracking-[0.05em] mb-1.5 flex items-center gap-1.5">
                    <Compass className="w-4 h-4 text-secondary" /> FILTER SUITES
                  </h4>
                  <p className="font-body text-[11px] text-slate-400">Filter through our luxury accommodations categories</p>
                </div>

                <div className="flex flex-col gap-2">
                  <button
                    onClick={() => setPriceFilter('all')}
                    className={`text-left px-4 py-3 rounded-xl font-headline text-xs font-bold tracking-wider transition-all cursor-pointer ${
                      priceFilter === 'all'
                        ? 'bg-primary text-white shadow-md'
                        : 'bg-slate-50 text-slate-500 hover:bg-slate-100'
                    }`}
                  >
                    ALL ACCOMMODATIONS
                  </button>
                  <button
                    onClick={() => setPriceFilter('under100')}
                    className={`text-left px-4 py-3 rounded-xl font-headline text-xs font-bold tracking-wider transition-all cursor-pointer ${
                      priceFilter === 'under100'
                        ? 'bg-primary text-white shadow-md'
                        : 'bg-slate-50 text-slate-500 hover:bg-slate-100'
                    }`}
                  >
                    UNDER $100 / NIGHT
                  </button>
                  <button
                    onClick={() => setPriceFilter('above100')}
                    className={`text-left px-4 py-3 rounded-xl font-headline text-xs font-bold tracking-wider transition-all cursor-pointer ${
                      priceFilter === 'above100'
                        ? 'bg-primary text-white shadow-md'
                        : 'bg-slate-50 text-slate-500 hover:bg-slate-100'
                    }`}
                  >
                    GRAND &amp; FAMILY CATEGORY ($100+)
                  </button>
                </div>
              </div>

              {/* Suites Lists Selection */}
              <div className="space-y-4">
                <span className="text-[10px] uppercase font-headline tracking-widest font-extrabold text-slate-400 mb-2 block">
                  CHOOSE A ROOM TO CUSTOMIZE WITH EXTRAS:
                </span>
                <div className="space-y-3">
                  {filteredRooms.map((room) => {
                    const isActive = room.id === selectedRoomId;
                    return (
                      <div
                        key={room.id}
                        onClick={() => {
                          setSelectedRoomId(room.id);
                          setActiveGalleryIndex(0);
                        }}
                        className={`p-6 rounded-2xl border transition-all cursor-pointer flex gap-4 items-center bg-white ${
                          isActive 
                            ? 'border-secondary shadow-lg shadow-secondary/5 ring-1 ring-secondary/20' 
                            : 'border-slate-150 hover:border-slate-350 shadow-sm'
                        }`}
                      >
                        <div className="w-16 h-16 rounded-xl overflow-hidden shrink-0 bg-slate-100">
                          <img alt={room.name} className="w-full h-full object-cover" src={room.image} />
                        </div>
                        <div className="flex-1">
                          <h4 className="font-headline font-bold text-sm text-primary">{room.name}</h4>
                          <span className="font-body text-xs text-slate-500">From ${room.startingPrice}/night</span>
                        </div>
                        {isActive && <Check className="w-4 h-4 text-secondary shrink-0" />}
                      </div>
                    );
                  })}
                </div>
              </div>

            </div>

            {/* Right Column (Focus Room Detail & live customize module) */}
            <div className="lg:col-span-8 flex flex-col gap-10">
              
              {/* Photo Showcase gallery */}
              <div className="bg-white rounded-3xl p-6 md:p-8 border border-slate-150 shadow-md">
                <div className="relative h-[280px] md:h-[420px] rounded-2xl overflow-hidden shadow-inner mb-4">
                  <img
                    alt={activeRoom.name}
                    className="w-full h-full object-cover transition-all"
                    src={activeRoom.gallery[activeGalleryIndex]}
                  />
                  <div className="absolute top-6 left-6 bg-primary text-secondary px-4 py-1.5 rounded-full font-headline text-[10px] font-black tracking-widest">
                    BASE RATE: ${activeRoom.startingPrice} USD
                  </div>
                </div>
                {/* Thumbnails */}
                <div className="grid grid-cols-3 gap-3">
                  {activeRoom.gallery.map((imgSrc, idx) => (
                    <button
                      key={idx}
                      onClick={() => setActiveGalleryIndex(idx)}
                      className={`h-16 rounded-xl overflow-hidden border-2 transition-all ${
                        activeGalleryIndex === idx ? 'border-secondary shadow-md' : 'border-transparent opacity-75'
                      }`}
                    >
                      <img alt="" className="w-full h-full object-cover" src={imgSrc} />
                    </button>
                  ))}
                </div>
              </div>

              {/* Suite specifics description and specs */}
              <div className="bg-white rounded-3xl p-8 md:p-10 border border-slate-150 shadow-md space-y-8">
                <div>
                  <div className="flex items-center gap-2 mb-2">
                    <Shield className="w-4 h-4 text-secondary" />
                    <span className="text-[10px] uppercase font-headline tracking-[0.2em] font-bold text-secondary">
                      LUXE SPECIFICATION MANUAL
                    </span>
                  </div>
                  <h2 className="font-headline text-3xl font-black text-primary mb-3">
                    {activeRoom.name}
                  </h2>
                  <p className="font-body text-sm text-slate-500 leading-relaxed">
                    {activeRoom.description}
                  </p>
                </div>

                {/* Specs parameters container */}
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4 pt-6 border-t border-slate-100">
                  <div className="p-4 bg-slate-50 rounded-xl border border-slate-200/50 text-center">
                    <span className="block font-headline font-bold text-primary text-sm">{activeRoom.size}</span>
                    <span className="text-[10px] text-slate-400 font-medium">Livable Space</span>
                  </div>
                  <div className="p-4 bg-slate-50 rounded-xl border border-slate-200/50 text-center">
                    <span className="block font-headline font-bold text-primary text-sm font-sans">{activeRoom.capacity}</span>
                    <span className="text-[10px] text-slate-400 font-medium">Ideal Capacity</span>
                  </div>
                  <div className="p-4 bg-slate-50 rounded-xl border border-slate-200/50 text-center">
                    <span className="block font-headline font-bold text-primary text-sm">{activeRoom.bedType}</span>
                    <span className="text-[10px] text-slate-400 font-medium">Bedding setup</span>
                  </div>
                  <div className="p-4 bg-slate-50 rounded-xl border border-slate-200/50 text-center">
                    <span className="block font-headline font-bold text-slate-800 text-sm">Quiet Zone</span>
                    <span className="text-[10px] text-slate-400 font-medium">Interiors acoustics</span>
                  </div>
                </div>

                {/* Amenities checklist info blocks */}
                <div className="space-y-4">
                  <h4 className="font-headline font-bold text-xs text-primary uppercase tracking-[0.1em]">
                    SUITE AMENITIES INCLUDED IN PRICE:
                  </h4>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                    {activeRoom.amenities.map((item, idx) => (
                      <div key={idx} className="flex items-start gap-2.5 text-xs text-slate-600">
                        <Check className="w-4 h-4 text-secondary shrink-0 mt-0.5" />
                        <span>{item}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* LIVE ESTIMATOR / CUSTOM UPGRADES MODULE (Pro-tier Feature) */}
                <div className="pt-8 border-t border-slate-200/60 flex flex-col gap-6">
                  <div>
                    <h4 className="font-headline font-black text-sm text-primary uppercase tracking-[0.05em] mb-1">
                      Customize Your Residence Extras (Optional)
                    </h4>
                    <p className="font-body text-[11px] text-slate-400">
                      Pre-select exclusive services. These options will be enclosed with your inquiry parameters.
                    </p>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {/* Extra 1 */}
                    <div
                      onClick={() => setVipPickup(!vipPickup)}
                      className={`p-4 rounded-xl border transition-all cursor-pointer flex justify-between items-center bg-white ${
                        vipPickup ? 'border-secondary bg-secondary/5 shadow' : 'border-slate-150 hover:border-slate-250'
                      }`}
                    >
                      <div className="flex-1 pr-3">
                        <span className="block font-headline font-bold text-xs text-primary">Airport VIP Pick-up</span>
                        <span className="text-[10px] text-slate-400 block mt-0.5">Direct luxury chauffeur from Lumbini runway</span>
                      </div>
                      <div className="text-right shrink-0">
                        <span className="font-headline text-xs font-bold text-secondary block">+ $15</span>
                        <span className="text-[9px] uppercase font-bold tracking-widest text-slate-300 block">{vipPickup ? 'Selected' : 'Add'}</span>
                      </div>
                    </div>

                    {/* Extra 2 */}
                    <div
                      onClick={() => setAyurvedicSpa(!ayurvedicSpa)}
                      className={`p-4 rounded-xl border transition-all cursor-pointer flex justify-between items-center bg-white ${
                        ayurvedicSpa ? 'border-secondary bg-secondary/5 shadow' : 'border-slate-150 hover:border-slate-250'
                      }`}
                    >
                      <div className="flex-1 pr-3">
                        <span className="block font-headline font-bold text-xs text-primary">Ayurvedic Body Massage</span>
                        <span className="text-[10px] text-slate-400 block mt-0.5">Pre-arranged 60 min session on arrival</span>
                      </div>
                      <div className="text-right shrink-0">
                        <span className="font-headline text-xs font-bold text-secondary block">+ $25</span>
                        <span className="text-[9px] uppercase font-bold tracking-widest text-slate-300 block">{ayurvedicSpa ? 'Selected' : 'Add'}</span>
                      </div>
                    </div>

                    {/* Extra 3 */}
                    <div
                      onClick={() => setPillowMenu(!pillowMenu)}
                      className={`p-4 rounded-xl border transition-all cursor-pointer flex justify-between items-center bg-white ${
                        pillowMenu ? 'border-secondary bg-secondary/5 shadow' : 'border-slate-150 hover:border-slate-250'
                      }`}
                    >
                      <div className="flex-1 pr-3">
                        <span className="block font-headline font-bold text-xs text-primary">Custom Pillow Menu</span>
                        <span className="text-[10px] text-slate-400 block mt-0.5">Select from latex, silk, or down-weighted</span>
                      </div>
                      <div className="text-right shrink-0">
                        <span className="font-headline text-xs font-bold text-secondary block">+ $5</span>
                        <span className="text-[9px] uppercase font-bold tracking-widest text-slate-300 block">{pillowMenu ? 'Selected' : 'Add'}</span>
                      </div>
                    </div>

                    {/* Extra 4 */}
                    <div
                      onClick={() => setHighFloor(!highFloor)}
                      className={`p-4 rounded-xl border transition-all cursor-pointer flex justify-between items-center bg-white ${
                        highFloor ? 'border-secondary bg-secondary/5 shadow' : 'border-slate-150 hover:border-slate-250'
                      }`}
                    >
                      <div className="flex-1 pr-3">
                        <span className="block font-headline font-bold text-xs text-primary">High-Floor Quiet Zone</span>
                        <span className="text-[10px] text-slate-400 block mt-0.5">Maximum heritage views &amp; total seclusion</span>
                      </div>
                      <div className="text-right shrink-0">
                        <span className="font-headline text-xs font-bold text-secondary block">FREE</span>
                        <span className="text-[9px] uppercase font-bold tracking-widest text-slate-300 block">{highFloor ? 'Selected' : 'Add'}</span>
                      </div>
                    </div>
                  </div>

                  {/* Summary of live prices */}
                  <div className="p-6 rounded-2xl bg-slate-50 border border-slate-150 flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
                    <div>
                      <span className="text-[10px] uppercase font-headline font-bold tracking-widest text-slate-400 block">DYNAMIC COMBINED ESTIMATE</span>
                      <span className="font-headline text-2xl font-black text-secondary">
                        ${estimatedTotal} USD <span className="text-slate-400 font-normal text-xs">/ Night</span>
                      </span>
                    </div>

                    <button
                      onClick={handleProceedBook}
                      className="bg-primary hover:bg-secondary text-white hover:text-white px-8 py-3.5 rounded-xl font-headline text-xs font-bold tracking-widest uppercase transition-colors inline-flex items-center gap-2.5 cursor-pointer shadow-md pointer-events-auto"
                    >
                      PROCEED TO INQUIRY <ArrowRight className="w-4 h-4" />
                    </button>
                  </div>
                </div>

              </div>

            </div>

          </div>
        </div>
      </section>
    </motion.div>
  );
}
