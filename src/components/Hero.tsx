import { ArrowRight, Phone } from 'lucide-react';

interface HeroProps {
  onOpenInquiry: (roomName?: string) => void;
}

export default function Hero({ onOpenInquiry }: HeroProps) {
  return (
    <header id="home" className="relative h-screen w-full flex items-center overflow-hidden pt-20">
      {/* Background Image Container */}
      <div className="absolute inset-0 z-0">
        <img
          alt="Luxury Resort Grand Exterior"
          className="w-full h-full object-cover scale-105"
          src="https://lh3.googleusercontent.com/aida/AP1WRLsHVZ78_XSPpEG5n0397_J3daGY9aR7styqesmhiUx9hwf2DXBhAGzJT_kYmyvvUjYS18HQ3jHnkZWAnslcN_QGve6noyNYBLSlBpZytG_bUMZQ3EO51FbzDcPs_sWsZiwOPsyGvC958vxcu4u2b55f2HB4Kmi9tyVYPfQOGhQKj3SZQLUiEScPRMagg6HAq9ktoPPNNK_SaNDR_EJNZqUBvMf9ykktk8e4kbjHeQdQ6ApDQK6axiPMAn32"
        />
        {/* Dark elegant premium overlay for text contrast */}
        <div className="absolute inset-0 bg-gradient-to-r from-primary/95 via-primary/70 to-primary/20"></div>
      </div>

      {/* Hero Content Container */}
      <div className="relative z-10 w-full px-5 md:px-16 max-w-7xl mx-auto text-white">
        <div className="max-w-3xl">
          {/* Subtle peak block */}
          <div className="flex items-center gap-3 mb-8">
            <span className="w-12 h-px bg-secondary"></span>
            <span className="font-headline text-secondary tracking-[0.35em] text-xs font-bold uppercase">
              THE PEAK OF HOSPITALITY
            </span>
          </div>

          <h1 className="font-headline text-4xl md:text-6xl font-bold leading-[1.1] mb-8 animate-fade-in tracking-tight">
            Experience Comfort &amp; <span className="text-secondary text-glow">Luxury</span> in Bhairahawa
          </h1>

          <p className="font-body text-base md:text-xl text-white/85 max-w-xl mb-12 leading-relaxed border-l-2 border-secondary/50 pl-6">
            Tailored for international travelers and spiritual seekers. Discover a luxury sanctuary of absolute peace just minutes from the sacred birth temple of Lord Buddha in Lumbini.
          </p>

          {/* Call to action blocks */}
          <div className="flex flex-wrap gap-4 md:gap-6">
            <a
              href="#rooms"
              className="group bg-secondary text-primary hover:bg-white px-8 py-4 rounded-lg font-headline text-xs font-bold tracking-widest hover:shadow-xl hover:shadow-secondary/20 transition-all text-center flex items-center justify-center gap-2"
            >
              EXPLORE SUITES
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </a>
            
            <button
              onClick={() => onOpenInquiry()}
              className="bg-white/10 backdrop-blur-md border border-white/20 text-white hover:bg-white/20 px-8 py-4 rounded-lg font-headline text-xs font-bold tracking-widest transition-all text-center flex items-center justify-center gap-2"
            >
              GET IN TOUCH
              <Phone className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>

      {/* Floating Scroll Indicator decoration */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 flex flex-col items-center gap-1.5 opacity-60 hover:opacity-100 transition-all cursor-pointer">
        <span className="text-[10px] uppercase font-headline tracking-[0.25em] text-white">Scroll Down</span>
        <div className="w-5 h-8 border border-white/30 rounded-full flex justify-center p-1.5">
          <div className="w-1 h-2 bg-secondary rounded-full animate-bounce"></div>
        </div>
      </div>
    </header>
  );
}
