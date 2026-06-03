import { motion } from 'motion/react';
import { Award, Eye, Heart, ShieldCheck, Sparkles, Sprout, Users } from 'lucide-react';

export default function AboutPage() {
  const values = [
    {
      icon: <Award className="w-6 h-6 text-secondary" />,
      title: 'Impeccable Luxury',
      description: 'Every selection inside our chambers—from premium bathrobes to individual micro-climatic control—carries the highest standards.',
    },
    {
      icon: <Heart className="w-6 h-6 text-secondary" />,
      title: 'Warm Nepalese Touch',
      description: 'Our guest relations officers carry the innate hospitality culture of Nepal, greeting you with genuine smiles and prompt assistance.',
    },
    {
      icon: <Sprout className="w-6 h-6 text-secondary" />,
      title: 'Deep Eco Sourcing',
      description: 'We prioritize our ecosystem. Our kitchens utilize local farm-fresh ingredients while our vanity kits are fully organic and biodegradable.',
    },
    {
      icon: <ShieldCheck className="w-6 h-6 text-secondary" />,
      title: 'Pure Spiritual Comfort',
      description: 'We honor our destination. Built as a serene, acoustic oasis to complement your peaceful explorations of sacred Lumbini.',
    },
  ];

  const team = [
    {
      name: 'Siddharth Thapa',
      role: 'General Manager',
      bio: 'With over 18 years of high-end corporate luxury hospitality experience in Singapore and Kathmandu, Siddharth ensures operations exist at global level.',
      image: 'https://lh3.googleusercontent.com/aida/AP1WRLuaneRNVP2chRjGK88d756YPbWvYO2XkrLxJnK3PJjewSA1QANjg_LKHN9pj_wjYwDrSA0sRT_CmxZ3QUo-WDMN6Uu4LwTKaqF8-s-32Jn0sm_JGzTO-D2CuHb-5zdrb7Iuh1NOizle6uMcFsVuc10DMBqeAhnyCdWD4Wldw3xH33l4X1fvl6HwmC5OyvL-dynm-fz9UNcdzBDL2hOmtyzLfZIGtyE25fV2soG6k-KZLBGYSe2v1XfYUrIX',
    },
    {
      name: 'Kabita Shrestha',
      role: 'Executive Chef',
      bio: 'Chef Kabita masterfully combines global techniques with traditional Nepalese Himalayan ingredients, curating our trademark fine dining menus.',
      image: 'https://lh3.googleusercontent.com/aida/AP1WRLuKwEOlM99lbvIjxfI-P576S8H5c5GFUVuk7yhSJfvBBnZVGo_PKlA7IFLb3AUCwIVTESIHESK_GUrtPBBvO3i5OP4_mow5646LrtpgV2AN1uN5fNT8t_Tubq5nTNrN4nPK3g4ocmycvokybVswSFm6902sdAUWND06KoJj4NicMmOIQd-5tG6CGEG6iYu1r_6m29MQZJOHAOdyO7R25ye_5ee_b8D8nFGfdVwvpwz2AGsV4lYDVKcs1FWV',
    },
    {
      name: 'Ayush Devkota',
      role: 'Head of Spa Rejuvenation',
      bio: 'An expert in traditional Ayurvedic massage and meditation therapies, Ayush designs customized treatments for spiritual rejuvenation.',
      image: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&w=300&q=80',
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
      <div className="relative h-[400px] w-full flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img
            alt="Lobby Grand Atrium Backdrop"
            className="w-full h-full object-cover"
            src="https://lh3.googleusercontent.com/aida/AP1WRLtelbs0p-rEKvpIk7Huu7TsDgwafQT_SnMBpr9D1hUU6k_rVI_cwUUHTkUt9E2uq3nXv9Gletp5yYsEvRafRiPvNRP34Se_r9VJVyF0OkuBOFo_FOGR492i5dc_b0_NHI5k5aAQsSWmNKSjPMLbTBHWLi63UpMl5I5LxbQNM_tal5Zua2gG-T4kzuIna_1L41ZdAkuOseAAhDx9-78DcQ4pmBtzzVJkaR9BOi6dL8CHf2NaEKZDK62magD-"
          />
          <div className="absolute inset-0 bg-[#0f172a]/85 backdrop-blur-sm"></div>
        </div>
        <div className="relative z-10 text-center text-white px-5 max-w-3xl">
          <span className="text-secondary font-headline text-xs font-bold tracking-[0.4em] uppercase mb-4 block">
            THE LUXE STORY
          </span>
          <h1 className="font-headline text-4xl md:text-5xl font-black mb-6">
            Our Story &amp; Heritage
          </h1>
          <p className="font-body text-slate-300 text-sm md:text-base leading-relaxed">
            Where contemporary luxury architecture and centuries of spiritual hospitality come together in perfect, timeless harmony.
          </p>
        </div>
      </div>

      {/* 2. Core Narrative Section */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-5 md:px-16">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div className="space-y-6">
              <span className="text-secondary font-headline text-xs font-bold tracking-[0.25em] uppercase block">
                PEACEFUL ELEVATION
              </span>
              <h2 className="font-headline text-3xl font-bold text-primary">
                A Modern Sanctuary in the Buddha Birthplace Gateway
              </h2>
              <p className="font-body text-slate-600 text-base leading-relaxed">
                Luxe Bhairahawa emerged from a straightforward vision: to build a high-caliber residential resort looking after discerning business travelers and devoted global pilgrims. Situated at the direct threshold of the serene sacred zones of Lumbini, our design incorporates absolute acoustic cancellation, robust material lines, and spatial comfort.
              </p>
              <p className="font-body text-slate-500 text-sm leading-relaxed">
                Whether you visit western Nepal to explore ancient ruins, participate in deep meditation programs at the monastic zones, or coordinate key national trade networks, our team ensures your residence is comfortable, safe, and premium.
              </p>
              
              <div className="pt-4 border-t border-slate-100 flex items-center gap-6">
                <div>
                  <span className="block font-headline text-3xl font-black text-secondary">100%</span>
                  <span className="text-xs text-slate-400 uppercase tracking-widest font-bold">Nepalese Hospitality</span>
                </div>
                <div className="w-px h-12 bg-slate-200"></div>
                <div>
                  <span className="block font-headline text-3xl font-black text-secondary">6 km</span>
                  <span className="text-xs text-slate-400 uppercase tracking-widest font-bold">From International Terminal</span>
                </div>
              </div>
            </div>

            <div className="relative h-[480px] rounded-2xl overflow-hidden shadow-2xl border border-slate-100">
              <img
                alt="Elite Fine Dining Setup"
                className="w-full h-full object-cover"
                src="https://lh3.googleusercontent.com/aida/AP1WRLumx3WhRk795OUroFCbJ0TbbCNKPP5TqmVeJMhpIJ8J_r3XzlEmeKLE0r-dKZXqOTeSsdvchG82_5L97tOOsmofG5UL-IDJVa1FjDioU3Wyjj3v_vuBR03Ixt9hdEuv1cQ8zXd0p7Rbp0r4G9Kj6YGRXU8uXuYFfiAYnM5Qq2HRN4Kzh0-KVBX_tCUh1nRyaTozQMmJ0EZz5Dormb-DsKfob4sJpPNmGa6NzDfHBbxU3VIJaHADjTmgw48Z"
              />
              <div className="absolute bottom-6 left-6 right-6 bg-white/95 backdrop-blur-md p-6 rounded-xl border border-slate-100">
                <span className="text-[10px] uppercase font-headline tracking-widest font-bold text-secondary text-glow mb-1 block">
                  CRAFTED GASTRONOMY
                </span>
                <p className="font-body text-xs text-slate-600 leading-relaxed">
                  "Our culinary practices bridge historic Nepalese spices and modern presentation, creating an unforgettable fusion."
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Our Values Grid */}
      <section className="py-24 bg-slate-50 border-y border-slate-100">
        <div className="max-w-7xl mx-auto px-5 md:px-16">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <span className="text-secondary font-headline text-xs font-bold tracking-[0.4em] uppercase mb-4 block">
              OUR INTENT
            </span>
            <h2 className="font-headline text-3xl font-bold text-primary">
              The Pillars That Support Our Quality
            </h2>
            <p className="font-body text-slate-500 text-sm mt-3">
              We operate with uncompromising dedication towards premium standard execution and community development.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            {values.map((val, idx) => (
              <div key={idx} className="bg-white p-8 rounded-2xl border border-slate-150 transition-all hover:shadow-xl group">
                <div className="w-12 h-12 bg-secondary/10 rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-all">
                  {val.icon}
                </div>
                <h4 className="font-headline font-bold text-primary text-base mb-3.5">
                  {val.title}
                </h4>
                <p className="font-body text-xs text-slate-500 leading-relaxed">
                  {val.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. Leadership Team Section */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-5 md:px-16">
          <div className="text-center max-w-2xl mx-auto mb-20">
            <span className="text-secondary font-headline text-xs font-bold tracking-[0.4em] uppercase mb-4 block">
              OUR PROFESSIONALS
            </span>
            <h2 className="font-headline text-3xl font-bold text-primary">
              The Curators of Your Sanctuary
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            {team.map((member, idx) => (
              <div key={idx} className="flex flex-col items-center text-center">
                <div className="w-48 h-48 rounded-full overflow-hidden mb-6 border-4 border-slate-50 ring-2 ring-secondary/20 shadow-lg shadow-primary/5">
                  <img
                    alt={member.name}
                    className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
                    src={member.image}
                  />
                </div>
                <h4 className="font-headline text-lg font-bold text-primary mb-1">
                  {member.name}
                </h4>
                <span className="text-xs uppercase font-headline font-bold tracking-widest text-secondary block mb-4">
                  {member.role}
                </span>
                <p className="font-body text-xs text-slate-500 leading-relaxed max-w-xs">
                  {member.bio}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. Sustainability Statement */}
      <section className="py-20 bg-primary text-white relative overflow-hidden">
        <div className="absolute inset-0 bg-radial-gradient from-white/5 to-transparent pointer-events-none"></div>
        <div className="max-w-5xl mx-auto px-5 text-center relative z-10 space-y-8">
          <span className="text-secondary font-headline text-xs font-bold tracking-[0.3em] uppercase block">
            SUSTAINABILITY PROMISE
          </span>
          <h2 className="font-headline text-2xl md:text-3xl font-bold leading-tight">
            "We believe that true modern luxury has to operate with carbon balance and respect the local ecosystem."
          </h2>
          <div className="h-px w-20 bg-secondary mx-auto"></div>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 max-w-3xl mx-auto text-center font-body text-xs text-slate-300">
            <div className="p-4 bg-white/5 rounded-xl border border-white/10">
              <span className="block font-headline text-white font-bold mb-1">Solar-Powered Thermal Kits</span>
              Water heating arrays powered by clean regional sunshine.
            </div>
            <div className="p-4 bg-white/5 rounded-xl border border-white/10">
              <span className="block font-headline text-white font-bold mb-1">Zero Waste Amenities</span>
              Ecotox kits, bio slippers, and natural glass-bottled options.
            </div>
            <div className="p-4 bg-white/5 rounded-xl border border-white/10">
              <span className="block font-headline text-white font-bold mb-1">Local Education Sourcing</span>
              2% of every direct suite booking supports primary school frameworks.
            </div>
          </div>
        </div>
      </section>
    </motion.div>
  );
}
