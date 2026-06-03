import { MapPin, Landmark, Plane, Compass, ArrowUpRight } from 'lucide-react';
import { ATTRACTIONS_DATA } from '../data';

export default function AttractionsSection() {
  return (
    <section className="py-24 bg-slate-100" id="attractions">
      <div className="max-w-7xl mx-auto px-5 md:px-16">
        
        {/* Header content */}
        <div className="text-center mb-16">
          <span className="text-secondary font-headline text-xs font-bold tracking-[0.4em] uppercase mb-4 block">
            THE NEIGHBORHOOD
          </span>
          <h2 className="font-headline text-3xl md:text-4xl font-bold text-primary">
            Discover the Heritage
          </h2>
          <p className="font-body text-slate-500 text-sm mt-4 max-w-xl mx-auto leading-relaxed">
            Conveniently situated to simplify exploration of the rich spiritual temples and modern air terminals in Lumbini.
          </p>
        </div>

        {/* Attractions Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
          {ATTRACTIONS_DATA.map((att) => {
            const isFlight = att.type === 'flight';
            return (
              <div
                key={att.id}
                className="bg-white rounded-2xl overflow-hidden shadow-md hover:shadow-xl transition-all duration-300 group flex flex-col lg:flex-row h-full border border-slate-200/40"
              >
                {/* Photo half block */}
                <div className="lg:w-1/2 overflow-hidden h-64 lg:h-auto relative">
                  <img
                    alt={att.name}
                    className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105"
                    src={att.image}
                  />
                  {/* Category badging tag */}
                  <span className="absolute top-4 left-4 bg-primary text-white text-[9px] tracking-widest font-black uppercase font-headline px-3 py-1 rounded">
                    {att.type.toUpperCase()}
                  </span>
                </div>

                {/* Details Half Block */}
                <div className="lg:w-1/2 p-8 md:p-10 flex flex-col justify-between">
                  <div>
                    <h3 className="font-headline text-xl font-bold text-primary mb-3">
                      {att.name}
                    </h3>
                    <p className="font-body text-slate-500 text-sm leading-relaxed mb-6">
                      {att.description}
                    </p>
                  </div>

                  <div className="pt-6 border-t border-slate-100 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3">
                    <div className="flex items-center gap-2 text-secondary font-headline text-[10px] font-bold tracking-widest uppercase">
                      {isFlight ? <Plane className="w-4 h-4" /> : <Compass className="w-4 h-4" />}
                      {att.timeAway}
                    </div>

                    <a
                      href={att.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-primary hover:text-secondary font-headline text-xs font-bold inline-flex items-center gap-1.5 focus:outline-none"
                    >
                      MAP LOOKUP <ArrowUpRight className="w-3.5 h-3.5" />
                    </a>
                  </div>
                </div>

              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
