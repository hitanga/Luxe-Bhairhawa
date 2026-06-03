import { useState } from 'react';
import { Wifi, Utensils, Phone, Car, Dumbbell, Sparkles, Waves, UsersRound, Bus, Shirt, CheckCircle, Clock } from 'lucide-react';
import { FACILITIES_DATA } from '../data';
import { AmenityDetail } from '../types';

interface FacilitiesSectionProps {
  onNavigate?: (page: string) => void;
}

export default function FacilitiesSection({ onNavigate }: FacilitiesSectionProps) {
  const [selectedFacility, setSelectedFacility] = useState<AmenityDetail | null>(null);

  const renderIcon = (iconName: string, className: string = "w-8 h-8 text-secondary") => {
    switch (iconName) {
      case 'wifi':
        return <Wifi className={className} />;
      case 'utensils':
        return <Utensils className={className} />;
      case 'phone':
        return <Phone className={className} />;
      case 'car':
        return <Car className={className} />;
      case 'dumbbell':
        return <Dumbbell className={className} />;
      case 'flower':
        return <Sparkles className={className} />;
      case 'waves':
        return <Waves className={className} />;
      case 'users-round':
        return <UsersRound className={className} />;
      case 'bus':
        return <Bus className={className} />;
      case 'shirt':
        return <Shirt className={className} />;
      default:
        return <Wifi className={className} />;
    }
  };

  return (
    <section className="py-24 bg-primary text-white" id="facilities">
      <div className="max-w-7xl mx-auto px-5 md:px-16">
        
        {/* Header Title elements */}
        <div className="text-center mb-16">
          <span className="text-secondary font-headline text-xs font-bold tracking-[0.4em] uppercase mb-4 block">
            REFINED SERVICES
          </span>
          <h2 className="font-headline text-3xl md:text-4xl font-bold">
            The Luxe Standard
          </h2>
          <p className="font-body text-xs text-white/50 tracking-wider uppercase mt-4">
            * Select any facility grid option to access exclusive timings and highlight details.
          </p>
        </div>

        {/* 10-Cell Interactive Border-Grid Layout */}
        <div className="grid grid-cols-2 lg:grid-cols-5 gap-px bg-white/10 border border-white/10 rounded-2xl overflow-hidden shadow-2xl">
          {FACILITIES_DATA.map((fac) => {
            return (
              <div
                key={fac.id}
                onClick={() => setSelectedFacility(fac)}
                className="bg-primary p-10 flex flex-col items-center gap-6 group hover:bg-secondary transition-all duration-500 cursor-pointer text-center relative"
              >
                <div className="transition-transform duration-500 group-hover:scale-110">
                  {renderIcon(fac.iconName, "w-10 h-10 text-secondary group-hover:text-primary transition-colors")}
                </div>
                <span className="font-headline text-[10px] font-bold tracking-widest text-slate-300 group-hover:text-primary transition-colors">
                  {fac.name}
                </span>

                {/* Micro highlight indicator dots */}
                {fac.highlight && (
                  <span className="absolute bottom-3 right-3 w-1.5 h-1.5 rounded-full bg-secondary group-hover:bg-primary opacity-50"></span>
                )}
              </div>
            );
          })}
        </div>

        {/* Active Info drawer display inside section */}
        {selectedFacility && (
          <div className="mt-12 bg-white/5 backdrop-blur-md rounded-xl p-8 border border-white/10 flex flex-col md:flex-row justify-between items-start md:items-center gap-6 transition-all animate-fade-in">
            <div className="flex gap-4 items-center">
              <div className="p-3.5 bg-secondary/15 rounded-xl border border-secondary/25">
                {renderIcon(selectedFacility.iconName, "w-8 h-8 text-secondary")}
              </div>
              <div>
                <span className="text-[10px] uppercase font-headline tracking-widest text-secondary block font-bold">
                  {selectedFacility.category} SERVICE
                </span>
                <h4 className="font-headline text-xl font-bold text-white mb-1">
                  {selectedFacility.name}
                </h4>
                <p className="font-body text-sm text-white/70 max-w-xl">
                  {selectedFacility.description}
                </p>
              </div>
            </div>

            <div className="flex flex-wrap gap-4 items-center shrink-0 w-full md:w-auto pt-4 md:pt-0 border-t border-white/10 md:border-t-0">
              <div className="p-3 bg-white/5 rounded-lg border border-white/10 flex items-center gap-2.5">
                <Clock className="w-4 h-4 text-secondary" />
                <span className="font-body text-xs font-semibold text-slate-300">
                  {selectedFacility.hours}
                </span>
              </div>
              <div className="p-3 bg-white/5 rounded-lg border border-white/10 flex items-center gap-2.5">
                <CheckCircle className="w-4 h-4 text-secondary" />
                <span className="font-body text-xs font-semibold text-slate-300">
                  {selectedFacility.highlight}
                </span>
              </div>
              <button
                onClick={() => setSelectedFacility(null)}
                className="text-xs font-semibold font-headline tracking-wider text-slate-400 hover:text-white uppercase px-3 py-2 border border-white/15 hover:border-white/40 rounded transition-colors"
              >
                Clear
              </button>
            </div>
          </div>
        )}

        {onNavigate && (
          <div className="text-center mt-12">
            <button
              onClick={() => onNavigate('facilities')}
              className="bg-secondary hover:bg-white text-white hover:text-primary px-8 py-4 rounded-2xl font-headline text-xs font-bold tracking-widest uppercase transition-all shadow-lg group inline-flex items-center gap-2 cursor-pointer pb-4 pt-4 border-none"
            >
              See Expanded Schedules &amp; Entry Guidelines &rarr;
            </button>
          </div>
        )}

      </div>
    </section>
  );
}
