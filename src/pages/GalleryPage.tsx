import { useState, useEffect, useCallback, useMemo } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, ChevronLeft, ChevronRight, Maximize2, Compass } from 'lucide-react';

export default function GalleryPage() {
  const [filter, setFilter] = useState<'all' | 'suites' | 'gastronomy' | 'relaxation' | 'lobby'>('all');
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const filterTabs = [
    { id: 'all', name: 'ALL CHRONICLES' },
    { id: 'suites', name: 'SUITES' },
    { id: 'gastronomy', name: 'GASTRONOMY' },
    { id: 'relaxation', name: 'RELAXATION & WELLNESS' },
    { id: 'lobby', name: 'LOBBY & ATRIUMS' },
  ];

  const galleryItems = [
    // Suites
    {
      url: 'https://lh3.googleusercontent.com/aida/AP1WRLv5BCyQjoc1tyo3Y6KwaP24h1a_7WS1UDSwHCt3XgikfDRVrmwbXxP_O5IVDEhqZRG5tnAMavfUKCaXBjGGVPhlInfVQ8ZYZAT-FXoQCHgjvmVvIQvfH26juZJbHfZOXx61efS5Ycn0EU1uMFONFEVwmZO68i83ybLR334RHvidT-d01pVB0ZwKnKx9DD4L2ljIULXWsZUgtrgIqgxeV8b8Bo94vgb6yCq1XwhvqGFlPpZMRF08664T__bs',
      category: 'suites',
      title: 'Deluxe Suite Ambient Master',
      caption: 'Warm ambient backlighting illuminating our premium timber headboards and Egyptian cotton bed arrays.',
    },
    {
      url: 'https://lh3.googleusercontent.com/aida/AP1WRLurThYIe09mS29H77Yn3Z6B9D-oG-E-E-rX8b3L5Q5_tSj2W7y5O6b7rYw3J5k5d-E-E',
      category: 'suites',
      title: 'Standard Residence Seclusion',
      caption: 'Carefully engineered acoustic triple-glazed windows and comfortable layout designed for modern business guests.',
    },
    {
      url: 'https://lh3.googleusercontent.com/aida/AP1WRLuoGidXF_LgC5g9_Sj4p5J9Y-E-E-rX8b3L5Q5_tSj2W7y5O6b7rYw3J5k5d-E-E',
      category: 'suites',
      title: 'Family Grand Living Compartment',
      caption: 'A sophisticated combination of interconnected lounge suites and reading desks offering plenty of room.',
    },

    // Gastronomy
    {
      url: 'https://lh3.googleusercontent.com/aida/AP1WRLumx3WhRk795OUroFCbJ0TbbCNKPP5TqmVeJMhpIJ8J_r3XzlEmeKLE0r-dKZXqOTeSsdvchG82_5L97tOOsmofG5UL-IDJVa1FjDioU3Wyjj3v_vuBR03Ixt9hdEuv1cQ8zXd0p7Rbp0r4G9Kj6YGRXU8uXuYFfiAYnM5Qq2HRN4Kzh0-KVBX_tCUh1nRyaTozQMmJ0EZz5Dormb-DsKfob4sJpPNmGa6NzDfHBbxU3VIJaHADjTmgw48Z',
      category: 'gastronomy',
      title: 'Zenith Restaurant Dining Table',
      caption: 'Elegantly curated fine dining setting featuring regional Nepalese tableware and customized crystal.',
    },
    {
      url: 'https://lh3.googleusercontent.com/aida/AP1WRLvC61Wp_D8fBwG98-a3h6tF4X3jQ1D1lYmB7vDhpP_LgC5g9_Sj4p5J9Y-E-E-rX8b3L5Q5_tSj2W7y5O6b7rYw3J5k5d-E-E',
      category: 'gastronomy',
      title: 'Curated Herbal Infusion service',
      caption: 'Organic herbal teas harvested in local Himalayan foothills and combined lovingly by our tea curators.',
    },

    // Relaxation
    {
      url: 'https://lh3.googleusercontent.com/aida/AP1WRLv681p_H_LgC5g9_Sj4p5J9Y-E-E-rX8b3L5Q5_tSj2W7y5O6b7rYw3J5k5d-E-E',
      category: 'relaxation',
      title: 'Rooftop Infinity Sky Pool',
      caption: 'Panoramic views over Western Nepal foothills meeting clean, glass-fenced aquatic waters.',
    },
    {
      url: 'https://lh3.googleusercontent.com/aida/AP1WRLtelbs0p-rEKvpIk7Huu7TsDgwafQT_SnMBpr9D1hUU6k_rVI_cwUUHTkUt9E2uq3nXv9Gletp5yYsEvRafRiPvNRP34Se_r9VJVyF0OkuBOFo_FOGR492i5dc_b0_NHI5k5aAQsSWmNKSjPMLbTBHWLi63UpMl5I5LxbQNM_tal5Zua2gG-T4kzuIna_1L41ZdAkuOseAAhDx9-78DcQ4pmBtzzVJkaR9BOi6dL8CHf2NaEKZDK62magD-',
      category: 'relaxation',
      title: 'Ayurvedic Treatment Room',
      caption: 'A comforting wellness space scented with organic camphor oils, built with acoustic isolation materials.',
    },

    // Lobby
    {
      url: 'https://lh3.googleusercontent.com/aida/AP1WRLtd9u_O-rEKvpIk7Huu7TsDgwafQT_SnMBpr9D1hUU6k_rVI_cwUUHTkUt9E2uq3nXv9Gletp5yYsEvRafRiPvNRP34Se_r9VJVyF0OkuBOFo_FOGR492i5dc_b0_NHI5k5aAQsSWmNKSjPMLbTBHWLi63UpMl5I5LxbQNM_tal5Zua2gG-T4kzuIna_1L41ZdAkuOseAAhDx9-78DcQ4pmBtzzVJkaR9BOi6dL8CHf2NaEKZDK62magD-',
      category: 'lobby',
      title: 'The Grand Atrium & Reception Dome',
      caption: 'Durable marble slab flooring paired with soaring architectural lines welcoming you into the sanctuary.',
    },
  ];

  // Filter images
  const filteredItems = useMemo(() => {
    return galleryItems.filter(item => filter === 'all' || item.category === filter);
  }, [filter]);

  // Handlers for sliding lightbox
  const nextSlide = useCallback(() => {
    if (lightboxIndex === null) return;
    setLightboxIndex((prev) => (prev !== null && prev < filteredItems.length - 1 ? prev + 1 : 0));
  }, [lightboxIndex, filteredItems.length]);

  const prevSlide = useCallback(() => {
    if (lightboxIndex === null) return;
    setLightboxIndex((prev) => (prev !== null && prev > 0 ? prev - 1 : filteredItems.length - 1));
  }, [lightboxIndex, filteredItems.length]);

  const closeLightbox = useCallback(() => {
    setLightboxIndex(null);
  }, []);

  // Keyboard navigation
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (lightboxIndex === null) return;
      if (e.key === 'ArrowRight') nextSlide();
      if (e.key === 'ArrowLeft') prevSlide();
      if (e.key === 'Escape') closeLightbox();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [lightboxIndex, nextSlide, prevSlide, closeLightbox]);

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
            alt="Lobby Atrium"
            className="w-full h-full object-cover"
            src="https://lh3.googleusercontent.com/aida/AP1WRLtd9u_O-rEKvpIk7Huu7TsDgwafQT_SnMBpr9D1hUU6k_rVI_cwUUHTkUt9E2uq3nXv9Gletp5yYsEvRafRiPvNRP34Se_r9VJVyF0OkuBOFo_FOGR492i5dc_b0_NHI5k5aAQsSWmNKSjPMLbTBHWLi63UpMl5I5LxbQNM_tal5Zua2gG-T4kzuIna_1L41ZdAkuOseAAhDx9-78DcQ4pmBtzzVJkaR9BOi6dL8CHf2NaEKZDK62magD-"
          />
          <div className="absolute inset-0 bg-[#0f172a]/85 backdrop-blur-sm"></div>
        </div>
        <div className="relative z-10 text-center text-white px-5 max-w-3xl">
          <span className="text-secondary font-headline text-xs font-bold tracking-[0.4em] uppercase mb-4 block">
            VISUAL CHRONICLES
          </span>
          <h1 className="font-headline text-4xl md:text-5xl font-black mb-4">
            Our Visual Gallery
          </h1>
          <p className="font-body text-slate-300 text-sm md:text-base leading-relaxed">
            Take a silent, cinematic journey through our beautifully crafted architecture, local culinary tables, and tranquil gardens.
          </p>
        </div>
      </div>

      {/* 2. Photo Grid & Category Tag Controls */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-5 md:px-16">
          
          {/* Tag Selectors */}
          <div className="flex flex-wrap justify-center gap-3 mb-16">
            {filterTabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setFilter(tab.id as any)}
                className={`px-5 py-2.5 rounded-full font-headline text-[10px] font-bold tracking-widest transition-all cursor-pointer ${
                  filter === tab.id
                    ? 'bg-secondary text-white shadow-lg shadow-secondary/10 translate-y-[-1px]'
                    : 'bg-slate-50 text-slate-500 hover:bg-slate-100 hover:text-primary'
                }`}
              >
                {tab.name}
              </button>
            ))}
          </div>

          {/* Picture Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            <AnimatePresence mode="popLayout">
              {filteredItems.map((item, index) => (
                <motion.div
                  key={item.title}
                  layout
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  transition={{ duration: 0.35 }}
                  className="group relative h-80 rounded-2xl overflow-hidden border border-slate-150 shadow-md cursor-pointer bg-slate-50"
                  onClick={() => setLightboxIndex(index)}
                >
                  <img
                    alt={item.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    src={item.url}
                  />
                  {/* Subtle hover gradient frame */}
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex flex-col justify-end p-6">
                    <span className="text-[10px] uppercase font-headline tracking-widest text-secondary font-bold mb-1">
                      {item.category}
                    </span>
                    <h5 className="font-headline font-bold text-white text-sm mb-1 flex items-center gap-2">
                      {item.title}  <Maximize2 className="w-3.5 h-3.5 opacity-70" />
                    </h5>
                    <p className="font-body text-[11px] text-slate-300 leading-normal line-clamp-2">
                      {item.caption}
                    </p>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>

        </div>
      </section>

      {/* 3. LIGHTBOX MODULE */}
      <AnimatePresence>
        {lightboxIndex !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-black/95 backdrop-blur-md flex flex-col justify-between p-6 overflow-hidden md:py-10"
          >
            {/* Top Bar controls */}
            <div className="flex justify-between items-center w-full max-w-7xl mx-auto text-white">
              <span className="font-headline text-[11px] font-bold tracking-widest text-secondary uppercase flex items-center gap-1.5">
                <Compass className="w-4 h-4" /> VISUALS SLIDER ({lightboxIndex + 1} / {filteredItems.length})
              </span>
              <button
                onClick={closeLightbox}
                className="p-3 bg-white/5 hover:bg-white/10 rounded-full transition-colors cursor-pointer text-white"
              >
                <X className="w-6 h-6" />
              </button>
            </div>

            {/* Middle Frame content */}
            <div className="relative flex-1 flex items-center justify-center w-full max-w-5xl mx-auto my-6 px-10">
              
              {/* Previous button */}
              <button
                onClick={prevSlide}
                className="absolute left-0 p-3 bg-white/5 hover:bg-white/10 hover:text-secondary text-white rounded-full transition-colors cursor-pointer"
              >
                <ChevronLeft className="w-6 h-6" />
              </button>

              {/* Main Expanded Image */}
              <div className="max-h-[60vh] md:max-h-[70vh] max-w-full rounded-xl overflow-hidden shadow-2xl border border-white/5 bg-slate-900 flex items-center justify-center">
                <img
                  alt={filteredItems[lightboxIndex].title}
                  className="max-h-full max-w-full object-contain"
                  src={filteredItems[lightboxIndex].url}
                />
              </div>

              {/* Next button */}
              <button
                onClick={nextSlide}
                className="absolute right-0 p-3 bg-white/5 hover:bg-white/10 hover:text-secondary text-white rounded-full transition-colors cursor-pointer"
              >
                <ChevronRight className="w-6 h-6" />
              </button>

            </div>

            {/* Bottom Details panel */}
            <div className="w-full max-w-3xl mx-auto text-center text-white space-y-2">
              <h4 className="font-headline text-lg font-bold text-secondary">
                {filteredItems[lightboxIndex].title}
              </h4>
              <p className="font-body text-xs text-slate-300 leading-relaxed">
                {filteredItems[lightboxIndex].caption}
              </p>
              <span className="text-[10px] text-slate-500 font-bold uppercase tracking-widest block pt-2">
                Categorized under: {filteredItems[lightboxIndex].category} • Use left/right arrow keys to flip
              </span>
            </div>

          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}
