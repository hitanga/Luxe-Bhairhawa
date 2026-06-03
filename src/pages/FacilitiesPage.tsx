import { useState } from 'react';
import { motion } from 'motion/react';
import { Clock, Users, Coffee, Waves, Heart, Dumbbell, Briefcase, Compass, ChevronRight, Check } from 'lucide-react';

export default function FacilitiesPage() {
  const [activeFacility, setActiveFacility] = useState<number>(0);

  const facilities = [
    {
      id: 'dining',
      name: 'Zenith Fine Dining & Cafe Lounge',
      subtitle: 'Nepalese Infusion & Global Gastronomy',
      icon: <Coffee className="w-5 h-5 text-secondary" />,
      image: 'https://lh3.googleusercontent.com/aida/AP1WRLumx3WhRk795OUroFCbJ0TbbCNKPP5TqmVeJMhpIJ8J_r3XzlEmeKLE0r-dKZXqOTeSsdvchG82_5L97tOOsmofG5UL-IDJVa1FjDioU3Wyjj3v_vuBR03Ixt9hdEuv1cQ8zXd0p7Rbp0r4G9Kj6YGRXU8uXuYFfiAYnM5Qq2HRN4Kzh0-KVBX_tCUh1nRyaTozQMmJ0EZz5Dormb-DsKfob4sJpPNmGa6NzDfHBbxU3VIJaHADjTmgw48Z',
      schedule: '06:00 AM - 11:00 PM Daily',
      entry: 'Complimentary Hot Breakfast for Suite guests; Open to public with booking',
      highlights: [
        'Organically sourced vegetables and grains from agricultural belts of Rupandehi',
        'Master-crafted Nepalese Khaja and traditional Thakali thali refined settings',
        'Fully stocked barista zone presenting artisanal Himalayan single-origin coffees',
        'Outdoor private poolside Gazebo tables for beautiful candle-light dinners',
      ],
      tagline: 'Refining local ingredients with world-class kitchen practices.',
    },
    {
      id: 'spa',
      name: 'Sattva Himalayan Ayurveda Spa',
      subtitle: 'Sacred Rejuvenation & Healing Rituals',
      icon: <Heart className="w-5 h-5 text-secondary" />,
      image: 'https://lh3.googleusercontent.com/aida/AP1WRLvC61Wp_D8fBwG98-a3h6tF4X3jQ1D1lYmB7vDhpP_LgC5g9_Sj4p5J9Y-E-E-rX8b3L5Q5_tSj2W7y5O6b7rYw3J5k5d-E-E',
      schedule: '08:00 AM - 09:00 PM Daily',
      entry: 'Pre-registered slot appointment required; Available at resort desk',
      highlights: [
        'Ayurvedic treatment sessions utilizing authentic Nepalese oils and herbs',
        'Traditional hot stone therapeutic massages for deep muscle relief',
        'Dedicated calm yoga dome with trained meditation coordinators',
        'Deep steam and authentic Himalayan salts inhalation chamber',
      ],
      tagline: 'Find your internal stillness block after intensive religious trail treks.',
    },
    {
      id: 'pool',
      name: 'Rooftop Oasis Infinity Pool',
      subtitle: 'Panorama Views & Restful Seclusion',
      icon: <Waves className="w-5 h-5 text-secondary" />,
      image: 'https://lh3.googleusercontent.com/aida/AP1WRLv681p_H_LgC5g9_Sj4p5J9Y-E-E-rX8b3L5Q5_tSj2W7y5O6b7rYw3J5k5d-E-E',
      schedule: '07:00 AM - 10:00 PM Daily',
      entry: 'Exclusively accessible for in-residence suite guests only',
      highlights: [
        'Splendid territorial views over central Siddharthanagar and distant horizons',
        'Fully water-temperature optimized with advanced continuous sand filter',
        'Poolside cocktail zone serving cold herbal elixirs and fresh mocktails',
        'Soft waterproof loungers and complimentary dry standard towels locker',
      ],
      tagline: 'Your perfect space to unwind while watching beautiful western Nepal sunsets.',
    },
    {
      id: 'meetings',
      name: 'Executive Business Summit Center',
      subtitle: 'State-of-the-Art Corporate Hostings',
      icon: <Briefcase className="w-5 h-5 text-secondary" />,
      image: 'https://lh3.googleusercontent.com/aida/AP1WRLtd9u_O-rEKvpIk7Huu7TsDgwafQT_SnMBpr9D1hUU6k_rVI_cwUUHTkUt9E2uq3nXv9Gletp5yYsEvRafRiPvNRP34Se_r9VJVyF0OkuBOFo_FOGR492i5dc_b0_NHI5k5aAQsSWmNKSjPMLbTBHWLi63UpMl5I5LxbQNM_tal5Zua2gG-T4kzuIna_1L41ZdAkuOseAAhDx9-78DcQ4pmBtzzVJkaR9BOi6dL8CHf2NaEKZDK62magD-',
      schedule: 'As per event itinerary requirements',
      entry: 'Contact direct sales desk for comprehensive packages',
      highlights: [
        'Seating infrastructure catering up to 120 key delegates smoothly',
        'Latest 4K digital projection and high-fidelity surrounding speaker set',
        'A couped lounge and business center with ultra-fast Wi-Fi connections',
        'Custom corporate catering available via internal Zenith Kitchen staff',
      ],
      tagline: 'A highly functional hub to execute state contracts and corporate conferences.',
    },
    {
      id: 'gym',
      name: 'Vigor Modern Athletic gym',
      subtitle: 'Precision Physical Strengthening',
      icon: <Dumbbell className="w-5 h-5 text-secondary" />,
      image: 'https://images.unsplash.com/photo-1540497077202-7c8a3999166f?auto=format&fit=crop&w=720&q=80',
      schedule: '05:00 AM - 11:00 PM Daily',
      entry: 'Complimentary unlimited access for all registered suite guests',
      highlights: [
        'Latest Technogym treadmills, heavy rowing rigs, and stairmasters',
        'Full range of high-grade dumbbells, free weights, and custom racks',
        'Central climate-controlled, airfiltered layout with sanitizing towels',
        'Professional fitness training consultants available by hourly reservation',
      ],
      tagline: 'Maintain your vital health regimens with modern cardiovascular and power assets.',
    },
    {
      id: 'shuttle',
      name: 'Lumbini Sacred Pilgrimage desk',
      subtitle: 'Private Chauffer & Guided Heritage Journeys',
      icon: <Compass className="w-5 h-5 text-secondary" />,
      image: 'https://lh3.googleusercontent.com/aida/AP1WRLtelbs0p-rEKvpIk7Huu7TsDgwafQT_SnMBpr9D1hUU6k_rVI_cwUUHTkUt9E2uq3nXv9Gletp5yYsEvRafRiPvNRP34Se_r9VJVyF0OkuBOFo_FOGR492i5dc_b0_NHI5k5aAQsSWmNKSjPMLbTBHWLi63UpMl5I5LxbQNM_tal5Zua2gG-T4kzuIna_1L41ZdAkuOseAAhDx9-78DcQ4pmBtzzVJkaR9BOi6dL8CHf2NaEKZDK62magD-',
      schedule: 'Desk operational 07:00 AM - 08:00 PM',
      entry: 'Tour guides and sedan slots reserved via guest relations desk',
      highlights: [
        'Fully dedicated air-conditioned private sedans (Toyota Prado and Scorpio selections)',
        'Experienced local tourism guides speaking fluent English, Hindi, and Nepali',
        'Fast-track reservation permissions for temple sectors and monastery entries',
        'Gautam Buddha International Airport (BHA) express pick-up connections',
      ],
      tagline: 'Embark on spiritual journeys without the stress of local transport coordinating.',
    },
  ];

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
            alt="Wellness Facilities Banner"
            className="w-full h-full object-cover animate-pulse-slow"
            src="https://lh3.googleusercontent.com/aida/AP1WRLurx3WhRk795OUroFCbJ0TbbCNKPP5TqmVeJMhpIJ8J_r3XzlEmeKLE0r-dKZXqOTeSsdvchG82_5L97tOOsmofG5UL-IDJVa1FjDioU3Wyjj3v_vuBR03Ixt9hdEuv1cQ8zXd0p7Rbp0r4G9Kj6YGRXU8uXuYFfiAYnM5Qq2HRN4Kzh0-KVBX_tCUh1nRyaTozQMmJ0EZz5Dormb-DsKfob4sJpPNmGa6NzDfHBbxU3VIJaHADjTmgw48Z"
          />
          <div className="absolute inset-0 bg-[#0f172a]/85 backdrop-blur-sm"></div>
        </div>
        <div className="relative z-10 text-center text-white px-5 max-w-3xl">
          <span className="text-secondary font-headline text-xs font-bold tracking-[0.4em] uppercase mb-4 block">
            THE LUXE EXPERIENCE
          </span>
          <h1 className="font-headline text-4xl md:text-5xl font-black mb-4">
            World-Class Comforts
          </h1>
          <p className="font-body text-slate-300 text-sm md:text-base leading-relaxed">
            Discover a sophisticated network of culinary excellence, holistic healing, and state-of-the-art enterprise workspaces.
          </p>
        </div>
      </div>

      {/* 2. Primary Layout Grid */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-5 md:px-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-start">
            
            {/* Sidebar Navigation - Left */}
            <div className="lg:col-span-4 space-y-6 lg:sticky lg:top-28">
              <div>
                <span className="text-secondary font-headline text-xs font-bold tracking-[0.2em] uppercase block mb-1">
                  CHOOSE RECREATION
                </span>
                <h3 className="font-headline text-2xl font-bold text-primary">
                  Select a Facility
                </h3>
              </div>

              <div className="flex flex-col gap-2.5">
                {facilities.map((fac, idx) => (
                  <button
                    key={fac.id}
                    onClick={() => setActiveFacility(idx)}
                    className={`flex items-center justify-between p-5 rounded-2xl border text-left transition-all cursor-pointer ${
                      activeFacility === idx
                        ? 'border-secondary bg-slate-50 shadow-md ring-1 ring-secondary/10'
                        : 'border-slate-150 hover:border-slate-300 bg-white'
                    }`}
                  >
                    <div className="flex items-center gap-4">
                      <div className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 ${
                        activeFacility === idx ? 'bg-secondary/10' : 'bg-slate-50'
                      }`}>
                        {fac.icon}
                      </div>
                      <div>
                        <span className="block font-headline font-bold text-xs text-primary">{fac.name.split(' - ')[0]}</span>
                        <span className="text-[10px] text-slate-400 font-medium block mt-0.5">{fac.subtitle}</span>
                      </div>
                    </div>
                    <ChevronRight className={`w-4 h-4 text-slate-400 transition-transform ${
                      activeFacility === idx ? 'translate-x-1.5 text-secondary' : ''
                    }`} />
                  </button>
                ))}
              </div>
            </div>

            {/* Showcase details view - Right */}
            <div className="lg:col-span-8 bg-slate-50 rounded-3xl border border-slate-150 p-6 md:p-10 shadow-lg">
              
              {/* Fade Active Block */}
              <div className="space-y-8">
                
                {/* Main image */}
                <div className="h-[280px] md:h-[380px] rounded-2xl overflow-hidden shadow-md">
                  <img
                    alt={facilities[activeFacility].name}
                    className="w-full h-full object-cover hover:scale-[1.03] transition-transform duration-700"
                    src={facilities[activeFacility].image}
                  />
                </div>

                {/* Core description block */}
                <div className="space-y-4">
                  <span className="text-secondary font-headline text-xs font-bold tracking-[0.2em] uppercase block">
                    {facilities[activeFacility].subtitle}
                  </span>
                  <h3 className="font-headline text-2xl md:text-3xl font-black text-primary">
                    {facilities[activeFacility].name}
                  </h3>
                  <p className="font-body text-slate-600 text-sm leading-relaxed italic">
                    "{facilities[activeFacility].tagline}"
                  </p>
                </div>

                {/* Practical specifications cards */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="bg-white p-4 rounded-xl border border-slate-150 flex items-start gap-4">
                    <Clock className="w-5 h-5 text-secondary shrink-0 mt-0.5" />
                    <div>
                      <span className="block font-headline font-bold text-xs text-primary">Operation Hours</span>
                      <span className="text-xs text-slate-500 font-medium block mt-0.5">{facilities[activeFacility].schedule}</span>
                    </div>
                  </div>
                  <div className="bg-white p-4 rounded-xl border border-slate-150 flex items-start gap-4">
                    <Users className="w-5 h-5 text-secondary shrink-0 mt-0.5" />
                    <div>
                      <span className="block font-headline font-bold text-xs text-primary">Access &amp; Entry Guidelines</span>
                      <span className="text-xs text-slate-500 font-medium block mt-0.5">{facilities[activeFacility].entry}</span>
                    </div>
                  </div>
                </div>

                {/* Fine Highlight bulletin checklist */}
                <div className="space-y-4 pt-6 border-t border-slate-200">
                  <h4 className="font-headline font-bold text-xs text-primary uppercase tracking-[0.1em]">
                    KEY UTILITY &amp; QUALITY FEATURES:
                  </h4>
                  <div className="space-y-3">
                    {facilities[activeFacility].highlights.map((item, idx) => (
                      <div key={idx} className="flex items-start gap-3 bg-white p-4 rounded-xl border border-slate-200/50">
                        <Check className="w-4.5 h-4.5 text-secondary shrink-0 mt-0.5" />
                        <span className="font-body text-xs text-slate-600 leading-relaxed font-medium">{item}</span>
                      </div>
                    ))}
                  </div>
                </div>

              </div>

            </div>

          </div>
        </div>
      </section>

      {/* 3. Proactive Contact Bridge section */}
      <section className="py-20 bg-primary text-white text-center relative overflow-hidden">
        <div className="absolute inset-0 bg-radial-gradient from-white/5 to-transparent pointer-events-none"></div>
        <div className="max-w-3xl mx-auto px-5 relative z-10 space-y-6">
          <span className="text-secondary font-headline text-xs font-bold tracking-[0.3em] uppercase block">
            HOSTING &amp; PRIVATE EVENTS
          </span>
          <h2 className="font-headline text-3xl font-bold">
            Planning a Curated Get-Together?
          </h2>
          <p className="font-body text-slate-300 text-sm max-w-xl mx-auto leading-relaxed">
            Our culinary team, conference suite, and pool gazebos are fully pre-configurable to cater to beautiful familial gatherings, elite corporate meets, or local banquets.
          </p>
          <div className="h-px w-20 bg-secondary/60 mx-auto"></div>
          <p className="font-body text-xs text-slate-400">
            Send an inquiry specifying your gathering headcount and event date for direct, custom packages.
          </p>
        </div>
      </section>
    </motion.div>
  );
}
