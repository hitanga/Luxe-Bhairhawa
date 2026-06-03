import { useState } from 'react';
import { ArrowRight, ChevronLeft, ChevronRight, X, Grid, Camera } from 'lucide-react';
import { GALLERY_IMAGES } from '../data';

interface InteractiveGalleryProps {
  onNavigate?: (page: string) => void;
}

export default function InteractiveGallery({ onNavigate }: InteractiveGalleryProps) {
  const [activeCategory, setActiveCategory] = useState<string>('All');
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const categories = ['All', 'Suites', 'Gastronomy', 'Relaxation', 'Leisure', 'Lobby'];

  const filteredImages = activeCategory === 'All'
    ? GALLERY_IMAGES
    : GALLERY_IMAGES.filter(img => img.category === activeCategory);

  const handleNext = () => {
    if (lightboxIndex !== null) {
      setLightboxIndex((lightboxIndex + 1) % filteredImages.length);
    }
  };

  const handlePrev = () => {
    if (lightboxIndex !== null) {
      setLightboxIndex((lightboxIndex - 1 + filteredImages.length) % filteredImages.length);
    }
  };

  return (
    <section className="py-24 bg-white" id="gallery">
      <div className="max-w-7xl mx-auto px-5 md:px-16">
        
        {/* Title details */}
        <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6">
          <div className="max-w-xl">
            <span className="text-secondary font-headline text-xs font-bold tracking-[0.4em] uppercase mb-4 block">
              A VISUAL JOURNEY
            </span>
            <h2 className="font-headline text-3xl md:text-4xl font-bold text-primary">
              Capturing Elegance
            </h2>
          </div>

          {/* Tab Filters */}
          <div className="flex flex-wrap gap-2">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => {
                  setActiveCategory(cat);
                  setLightboxIndex(null);
                }}
                className={`px-4 py-2 rounded-full font-headline text-xs font-bold tracking-wider transition-all cursor-pointer ${
                  activeCategory === cat
                    ? 'bg-primary text-white shadow-md'
                    : 'bg-slate-50 text-slate-500 hover:bg-slate-100'
                }`}
              >
                {cat.toUpperCase()}
              </button>
            ))}
          </div>
        </div>

        {/* Gallery Interactive Grid layout */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {filteredImages.map((img, idx) => (
            <div
              key={idx}
              onClick={() => setLightboxIndex(idx)}
              className="group rounded-2xl overflow-hidden relative h-80 shadow-md cursor-pointer border border-slate-150"
            >
              {/* Image element */}
              <img
                alt={img.title}
                className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105"
                src={img.url}
              />
              {/* Blur detailed backdrop hover overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-primary/80 via-primary/30 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex flex-col justify-end p-8">
                <span className="text-secondary font-headline text-[10px] font-bold tracking-widest uppercase mb-1.5 flex items-center gap-1">
                  <Camera className="w-3.5 h-3.5 text-secondary" /> {img.category}
                </span>
                <span className="font-headline text-white text-base font-bold tracking-wide">
                  {img.title}
                </span>
              </div>
            </div>
          ))}
        </div>

        {/* Lightbox Overlay */}
        {lightboxIndex !== null && filteredImages[lightboxIndex] && (
          <div className="fixed inset-0 bg-slate-950/95 backdrop-blur-md flex items-center justify-center z-50 p-4">
            
            {/* Top Info metrics */}
            <div className="absolute top-4 left-4 text-white/50 text-xs font-headline font-semibold">
              IMAGE {lightboxIndex + 1} OF {filteredImages.length} &bull; {filteredImages[lightboxIndex].category.toUpperCase()}
            </div>

            {/* Close Lightbox */}
            <button
              onClick={() => setLightboxIndex(null)}
              className="absolute top-4 right-4 bg-white/10 hover:bg-white/20 p-2.5 rounded-full text-white transition-colors cursor-pointer"
            >
              <X className="w-6 h-6" />
            </button>

            {/* Lightbox Slider Main visual area */}
            <div className="relative max-w-5xl w-full flex items-center justify-center">
              
              {/* Left Selector Arrow */}
              <button
                onClick={handlePrev}
                className="absolute left-2 md:-left-16 bg-white/10 hover:bg-white/20 hover:text-secondary p-3 rounded-full text-white transition-colors z-10 cursor-pointer"
              >
                <ChevronLeft className="w-6 h-6" />
              </button>

              <div className="flex flex-col items-center gap-4">
                <img
                  alt="active lightbox preview"
                  className="max-h-[75vh] max-w-full object-contain rounded-xl shadow-2xl"
                  src={filteredImages[lightboxIndex].url}
                />
                
                {/* Image Details Caption text */}
                <p className="font-headline text-white text-base font-semibold tracking-wide text-center">
                  {filteredImages[lightboxIndex].title}
                </p>
              </div>

              {/* Right Selector Arrow */}
              <button
                onClick={handleNext}
                className="absolute right-2 md:-right-16 bg-white/10 hover:bg-white/20 hover:text-secondary p-3 rounded-full text-white transition-colors z-10 cursor-pointer"
              >
                <ChevronRight className="w-6 h-6" />
              </button>

            </div>

          </div>
        )}

        {onNavigate && (
          <div className="text-center mt-16 animate-fade-in">
            <button
              onClick={() => onNavigate('gallery')}
              className="bg-white border border-slate-200 hover:border-secondary hover:text-secondary text-primary px-8 py-4 rounded-2xl font-headline text-xs font-bold tracking-widest uppercase transition-all shadow-sm group inline-flex items-center gap-2 cursor-pointer pb-4 pt-4"
            >
              View Extended High-Definition Gallery Slider <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </button>
          </div>
        )}

      </div>
    </section>
  );
}
