import { useState } from 'react';
import { Sparkles, MapPin, CheckCircle, Info, Landmark } from 'lucide-react';

interface AboutSectionProps {
  onNavigate?: (page: string) => void;
}

export default function AboutSection({ onNavigate }: AboutSectionProps) {
  const [activeInfo, setActiveInfo] = useState<'family' | 'lumbini' | null>(null);

  return (
    <section className="py-24 bg-white" id="about">
      <div className="max-w-7xl mx-auto px-5 md:px-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">
          
          {/* Visual Grid representing layout of two images */}
          <div className="lg:col-span-7 relative">
            <div className="relative z-10 grid grid-cols-2 gap-4">
              <img
                alt="Golden Atrium Lobby Interior decoration of Luxe Bhairahawa"
                className="rounded-xl shadow-2xl w-full h-[450px] object-cover mt-12 transition-transform duration-700 hover:scale-[1.02]"
                src="https://lh3.googleusercontent.com/aida/AP1WRLtelbs0p-rEKvpIk7Huu7TsDgwafQT_SnMBpr9D1hUU6k_rVI_cwUUHTkUt9E2uq3nXv9Gletp5yYsEvRafRiPvNRP34Se_r9VJVyF0OkuBOFo_FOGR492i5dc_b0_NHI5k5aAQsSWmNKSjPMLbTBHWLi63UpMl5I5LxbQNM_tal5Zua2gG-T4kzuIna_1L41ZdAkuOseAAhDx9-78DcQ4pmBtzzVJkaR9BOi6dL8CHf2NaEKZDK62magD-"
              />
              <img
                alt="Elite Fine Dining table setups with velvet color chairs"
                className="rounded-xl shadow-xl w-full h-[350px] object-cover transition-transform duration-700 hover:scale-[1.02]"
                src="https://lh3.googleusercontent.com/aida/AP1WRLumx3WhRk795OUroFCbJ0TbbCNKPP5TqmVeJMhpIJ8J_r3XzlEmeKLE0r-dKZXqOTeSsdvchG82_5L97tOOsmofG5UL-IDJVa1FjDioU3Wyjj3v_vuBR03Ixt9hdEuv1cQ8zXd0p7Rbp0r4G9Kj6YGRXU8uXuYFfiAYnM5Qq2HRN4Kzh0-KVBX_tCUh1nRyaTozQMmJ0EZz5Dormb-DsKfob4sJpPNmGa6NzDfHBbxU3VIJaHADjTmgw48Z"
              />
            </div>
            
            {/* Minimal atmospheric backing shapes */}
            <div className="absolute -top-10 -left-10 w-40 h-40 bg-slate-100 rounded-full -z-0 opacity-50"></div>
            <div className="absolute bottom-0 right-0 w-64 h-64 bg-secondary/5 rounded-full -z-0"></div>
          </div>

          {/* Description Content */}
          <div className="lg:col-span-5 flex flex-col gap-8">
            <div>
              <span className="text-secondary font-headline text-xs font-bold tracking-[0.4em] uppercase mb-4 block">
                ABOUT OUR HAVEN
              </span>
              <h2 className="font-headline text-3xl md:text-4xl font-bold text-primary leading-tight mb-6">
                Modern Luxury Meets Traditional Warmth
              </h2>
              <p className="font-body text-slate-600 text-base md:text-lg leading-relaxed mb-4">
                Strategically premium-positioned in the heart of Bhairahawa, Luxe offers an elite blend of contemporary architecture and authentic, warm Nepalese hospitality.
              </p>
              <p className="font-body text-slate-500 text-sm leading-relaxed">
                We serve as a peaceful global sanctuary for international travelers, business executives, and dedicated pilgrims journeying to the birthplace of Lord Buddha in Lumbini.
              </p>
              {onNavigate && (
                <div className="pt-4">
                  <button
                    onClick={() => onNavigate('about')}
                    className="font-headline text-xs font-bold text-secondary hover:text-primary transition-all inline-flex items-center gap-2 cursor-pointer uppercase tracking-widest bg-transparent border-none p-0"
                  >
                    READ OUR HERITAGE STORY &amp; TEAM &rarr;
                  </button>
                </div>
              )}
            </div>

            {/* Value Propositions */}
            <div className="space-y-6">
              {/* Prop 1 */}
              <div
                onClick={() => setActiveInfo(activeInfo === 'family' ? null : 'family')}
                className={`flex gap-5 items-start p-4 rounded-xl border transition-all cursor-pointer ${
                  activeInfo === 'family'
                    ? 'bg-slate-50 border-secondary'
                    : 'bg-transparent border-slate-100 hover:border-slate-300'
                }`}
              >
                <div className="bg-primary text-secondary p-3 rounded-xl">
                  <Sparkles className="w-6 h-6" />
                </div>
                <div className="flex-1">
                  <div className="flex items-center justify-between">
                    <h4 className="font-headline font-bold text-primary text-sm">Family Centric Setup</h4>
                    <span className="text-xs text-secondary font-semibold font-headline flex items-center gap-1">
                      <Info className="w-3 h-3" /> Info
                    </span>
                  </div>
                  <p className="font-body text-xs text-slate-500 mt-1">
                    Expansive suites specifically curated for the ultimate in multi-generational family comfort and privacy.
                  </p>
                  
                  {activeInfo === 'family' && (
                    <div className="mt-3 pt-3 border-t border-slate-200/50 text-xs text-slate-600 space-y-2">
                      <p className="flex items-center gap-1.5 font-medium text-slate-700">
                        <CheckCircle className="w-3.5 h-3.5 text-secondary" /> Kid accessories available on-demand
                      </p>
                      <p className="flex items-center gap-1.5 font-medium text-slate-700">
                        <CheckCircle className="w-3.5 h-3.5 text-secondary" /> Soundproof interior doors for maximum acoustics
                      </p>
                    </div>
                  )}
                </div>
              </div>

              {/* Prop 2 */}
              <div
                onClick={() => setActiveInfo(activeInfo === 'lumbini' ? null : 'lumbini')}
                className={`flex gap-5 items-start p-4 rounded-xl border transition-all cursor-pointer ${
                  activeInfo === 'lumbini'
                    ? 'bg-slate-50 border-secondary'
                    : 'bg-transparent border-slate-100 hover:border-slate-300'
                }`}
              >
                <div className="bg-secondary text-primary p-3 rounded-xl shadow-lg shadow-secondary/10">
                  <MapPin className="w-6 h-6" />
                </div>
                <div className="flex-1">
                  <div className="flex items-center justify-between">
                    <h4 className="font-headline font-bold text-primary text-sm">Prime Historic Location</h4>
                    <span className="text-xs text-secondary font-semibold font-headline flex items-center gap-1">
                      <Info className="w-3 h-3" /> Info
                    </span>
                  </div>
                  <p className="font-body text-xs text-slate-500 mt-1">
                    Just 10 minutes from Gautam Buddha International Airport and 25 minutes from the sacred temple of Lumbini.
                  </p>

                  {activeInfo === 'lumbini' && (
                    <div className="mt-3 pt-3 border-t border-slate-200/50 text-xs text-slate-600 space-y-2">
                      <p className="flex items-center gap-1.5 font-medium text-slate-700">
                        <Landmark className="w-3.5 h-3.5 text-secondary" /> Easy access to international Buddhist monestaries
                      </p>
                      <p className="flex items-center gap-1.5 font-medium text-slate-700">
                        <CheckCircle className="w-3.5 h-3.5 text-secondary" /> Complimentary pickup and dropoff services
                      </p>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
