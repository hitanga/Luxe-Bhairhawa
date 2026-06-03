import { useState } from 'react';
import { Wifi, Wind, Tv, Utensils, Award, CornerDownRight, Check, X, ArrowRight, UserSquare, Maximize2 } from 'lucide-react';
import { ROOMS_DATA } from '../data';
import { Room } from '../types';

interface RoomsSectionProps {
  onSelectInquire: (roomName: string) => void;
  onNavigate?: (page: string) => void;
}

export default function RoomsSection({ onSelectInquire, onNavigate }: RoomsSectionProps) {
  const [selectedRoom, setSelectedRoom] = useState<Room | null>(null);
  const [activeGalleryIndex, setActiveGalleryIndex] = useState(0);

  const getIconComponent = (iconName: string) => {
    switch (iconName) {
      case 'wifi':
        return <Wifi className="w-4 h-4 text-slate-400" />;
      case 'wind':
        return <Wind className="w-4 h-4 text-slate-400" />;
      case 'tv':
        return <Tv className="w-4 h-4 text-slate-400" />;
      case 'kitchen':
        return <Utensils className="w-4 h-4 text-slate-400" />;
      default:
        return <Wifi className="w-4 h-4 text-slate-400" />;
    }
  };

  return (
    <section className="py-24 bg-slate-50" id="rooms">
      <div className="max-w-7xl mx-auto px-5 md:px-16">
        
        {/* Header Block & Navigation */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
          <div className="max-w-2xl">
            <span className="text-secondary font-headline text-xs font-bold tracking-[0.4em] uppercase mb-4 block">
              STAY WITH US
            </span>
            <h2 className="font-headline text-3xl md:text-4xl font-bold text-primary">
              Unrivaled Accommodations
            </h2>
          </div>
          <div className="flex gap-2 text-slate-500 font-body text-xs font-medium">
            * Select details to access room specifications and custom options.
          </div>
        </div>

        {/* Room Catalog Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
          {ROOMS_DATA.map((room) => {
            const isDeluxe = room.id === 'deluxe-premium';
            return (
              <div
                key={room.id}
                className={`group bg-white rounded-xl overflow-hidden shadow-sm hover:shadow-2xl transition-all duration-500 flex flex-col justify-between ${
                  isDeluxe ? 'border-2 border-secondary/20 relative md:scale-105 z-10' : ''
                }`}
              >
                {/* Popular Badge */}
                {room.popular && (
                  <div className="absolute -top-4 right-8 bg-secondary text-primary px-4 py-1.5 rounded-full font-headline text-[10px] font-black tracking-[0.2em] shadow-lg z-20">
                    MOST POPULAR
                  </div>
                )}

                {/* Banner Image */}
                <div className="relative h-64 overflow-hidden">
                  <img
                    alt={room.name}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                    src={room.image}
                  />
                  <div className="absolute top-6 left-6 bg-white px-3 py-1 rounded font-headline text-[10px] font-bold tracking-widest text-primary shadow-lg">
                    STARTING ${room.startingPrice}
                  </div>
                </div>

                {/* Info Container */}
                <div className="p-8 flex flex-col flex-1 justify-between">
                  <div>
                    <h3 className="font-headline text-xl md:text-2xl font-bold text-primary mb-2">
                      {room.name}
                    </h3>
                    <p className="font-body text-xs text-secondary font-medium uppercase tracking-wider mb-4">
                      {room.tagline}
                    </p>
                    <p className="font-body text-sm text-slate-500 mb-6 line-clamp-3">
                      {room.description}
                    </p>
                  </div>

                  {/* Specs & Footer Details */}
                  <div className="pt-6 border-t border-slate-100 flex items-center justify-between">
                    <div className="flex gap-3">
                      {room.icons.map((icon, idx) => (
                        <span key={idx} title={room.amenities[idx] || icon}>
                          {getIconComponent(icon)}
                        </span>
                      ))}
                    </div>

                    <button
                      onClick={() => {
                        setSelectedRoom(room);
                        setActiveGalleryIndex(0);
                      }}
                      className="font-headline text-xs font-bold text-secondary tracking-widest hover:translate-x-1 transition-transform inline-flex items-center gap-1.5"
                    >
                      DETAILS <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Modal: Interactive Room Detail Viewer */}
        {selectedRoom && (
          <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm flex items-center justify-center z-50 p-4 overflow-y-auto">
            <div className="bg-white rounded-2xl max-w-4xl w-full shadow-2xl overflow-hidden relative border border-slate-100 flex flex-col max-h-[90vh]">
              {/* Close Button Pin */}
              <button
                onClick={() => setSelectedRoom(null)}
                className="absolute top-4 right-4 bg-white/90 hover:bg-slate-150 p-2.5 rounded-full text-slate-800 hover:text-black z-30 transition-colors shadow-md focus:outline-none"
              >
                <X className="w-5 h-5" />
              </button>

              <div className="overflow-y-auto flex-1">
                <div className="grid grid-cols-1 md:grid-cols-2">
                  {/* Left Column: Interactive Image Gallery */}
                  <div className="p-6 md:p-8 bg-slate-50 flex flex-col gap-4">
                    <div className="relative h-64 md:h-80 rounded-xl overflow-hidden shadow-inner">
                      <img
                        alt={selectedRoom.name}
                        className="w-full h-full object-cover transition-all"
                        src={selectedRoom.gallery[activeGalleryIndex]}
                      />
                    </div>
                    {/* Thumbnails list */}
                    <div className="grid grid-cols-3 gap-3">
                      {selectedRoom.gallery.map((imgSrc, idx) => (
                        <button
                          key={idx}
                          onClick={() => setActiveGalleryIndex(idx)}
                          className={`h-16 rounded-lg overflow-hidden border-2 transition-all ${
                            activeGalleryIndex === idx ? 'border-secondary shadow-md' : 'border-transparent'
                          }`}
                        >
                          <img alt="room preview" className="w-full h-full object-cover" src={imgSrc} />
                        </button>
                      ))}
                    </div>

                    {/* Room Basic Badging specs */}
                    <div className="mt-4 grid grid-cols-3 gap-2 text-center text-xs">
                      <div className="p-3 bg-white rounded-lg border border-slate-200/50">
                        <span className="block font-headline font-semibold text-primary">{selectedRoom.size}</span>
                        <span className="text-[10px] text-slate-400 font-medium">Room Size</span>
                      </div>
                      <div className="p-3 bg-white rounded-lg border border-slate-200/50">
                        <span className="block font-headline font-semibold text-primary">{selectedRoom.capacity}</span>
                        <span className="text-[10px] text-slate-400 font-medium">Capacity</span>
                      </div>
                      <div className="p-3 bg-white rounded-lg border border-slate-200/50">
                        <span className="block font-headline font-semibold text-primary">{selectedRoom.bedType}</span>
                        <span className="text-[10px] text-slate-400 font-medium">Bed Option</span>
                      </div>
                    </div>
                  </div>

                  {/* Right Column: Key Details & Features list */}
                  <div className="p-6 md:p-8 flex flex-col justify-between">
                    <div>
                      <div className="flex items-center gap-2 mb-2">
                        <Award className="w-4 h-4 text-secondary" />
                        <span className="text-[10px] uppercase font-headline tracking-[0.2em] font-bold text-secondary">
                          PREMIUM SUITE OFFER
                        </span>
                      </div>
                      <h3 className="font-headline text-2xl md:text-3xl font-black text-primary mb-2">
                        {selectedRoom.name}
                      </h3>
                      <p className="font-body text-sm text-slate-500 mb-6 leading-relaxed">
                        {selectedRoom.description}
                      </p>

                      <h4 className="font-headline font-bold text-xs text-primary uppercase tracking-[0.1em] mb-3">
                        REFINED SUITE AMENITIES INCLUDED:
                      </h4>
                      <ul className="space-y-2 mb-8">
                        {selectedRoom.amenities.map((item, idx) => (
                          <li key={idx} className="flex items-start gap-2.5 text-xs text-slate-600">
                            <Check className="w-4 h-4 text-secondary shrink-0 mt-0.5" />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="pt-6 border-t border-slate-100 flex items-center justify-between gap-4">
                      <div>
                        <span className="text-[10px] text-slate-400 block uppercase font-headline tracking-widest">
                          STARTING RATE
                        </span>
                        <span className="font-headline text-2xl font-black text-secondary">
                          ${selectedRoom.startingPrice} <span className="text-xs text-slate-500 font-normal">/ Night</span>
                        </span>
                      </div>

                      <button
                        onClick={() => {
                          onSelectInquire(selectedRoom.name);
                          setSelectedRoom(null);
                        }}
                        className="bg-primary hover:bg-secondary text-white hover:text-white px-6 py-3 rounded-lg font-headline text-xs font-bold tracking-widest transition-colors cursor-pointer"
                      >
                        INQUIRE ROOM NOW
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {onNavigate && (
          <div className="text-center mt-16 animate-fade-in">
            <button
              onClick={() => onNavigate('rooms')}
              className="bg-white border border-slate-200 hover:border-secondary hover:text-secondary text-primary px-8 py-4 rounded-2xl font-headline text-xs font-bold tracking-widest uppercase transition-all shadow-sm group inline-flex items-center gap-2 cursor-pointer pb-4 pt-4"
            >
              View Suite Catalogue &amp; Select Custom Extras <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </button>
          </div>
        )}

      </div>
    </section>
  );
}
