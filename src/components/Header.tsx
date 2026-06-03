import { useState, useEffect } from 'react';
import { Menu, X, Globe, Share2 } from 'lucide-react';

interface HeaderProps {
  currentPage: string;
  onNavigate: (page: string) => void;
  onOpenInquiry: (roomName?: string) => void;
}

export default function Header({ currentPage, onNavigate, onOpenInquiry }: HeaderProps) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 80) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleShare = async () => {
    if (navigator.share) {
      try {
        await navigator.share({
          title: 'Luxe Bhairahawa Resort',
          text: 'Experience Comfort & Luxury in Bhairahawa near Lumbini Buddha Birthplace.',
          url: window.location.href,
        });
      } catch (err) {
        console.log('Error sharing:', err);
      }
    } else {
      navigator.clipboard.writeText(window.location.href);
      alert('Link copied to clipboard!');
    }
  };

  const handleLinkClick = (page: string) => {
    onNavigate(page);
    setMobileMenuOpen(false);
  };

  return (
    <nav
      id="main-nav"
      className={`fixed top-0 w-full z-50 transition-all duration-300 border-b ${
        isScrolled
          ? 'bg-white/95 backdrop-blur-md border-slate-100 shadow-md py-3'
          : 'bg-white/80 backdrop-blur-md border-transparent py-4'
      }`}
    >
      <div className="flex justify-between items-center w-full px-5 md:px-16 max-w-7xl mx-auto">
        {/* Brand Logo */}
        <button
          onClick={() => handleLinkClick('home')}
          className="flex items-center gap-2 group focus:outline-none text-left cursor-pointer bg-transparent border-none p-0"
        >
          <div className="flex flex-col">
            <span className="font-headline text-xl md:text-2xl font-extrabold text-primary tracking-widest uppercase transition-colors group-hover:text-secondary">
              LUXE
            </span>
            <span className="font-headline text-[9px] font-semibold text-secondary tracking-[0.4em] uppercase -mt-1 pl-0.5">
              BHAIRAHAWA
            </span>
          </div>
        </button>

        {/* Desktop Navigation Link buttons */}
        <div className="hidden md:flex items-center gap-8">
          <button
            onClick={() => handleLinkClick('home')}
            className={`font-headline text-xs font-black tracking-widest uppercase transition-colors cursor-pointer border-none bg-transparent ${
              currentPage === 'home' ? 'text-secondary' : 'text-slate-650 hover:text-secondary'
            }`}
          >
            HOME
          </button>
          <button
            onClick={() => handleLinkClick('about')}
            className={`font-headline text-xs font-black tracking-widest uppercase transition-colors cursor-pointer border-none bg-transparent ${
              currentPage === 'about' ? 'text-secondary' : 'text-slate-650 hover:text-secondary'
            }`}
          >
            ABOUT
          </button>
          <button
            onClick={() => handleLinkClick('rooms')}
            className={`font-headline text-xs font-black tracking-widest uppercase transition-colors cursor-pointer border-none bg-transparent ${
              currentPage === 'rooms' ? 'text-secondary' : 'text-slate-650 hover:text-secondary'
            }`}
          >
            ROOMS
          </button>
          <button
            onClick={() => handleLinkClick('facilities')}
            className={`font-headline text-xs font-black tracking-widest uppercase transition-colors cursor-pointer border-none bg-transparent ${
              currentPage === 'facilities' ? 'text-secondary' : 'text-slate-650 hover:text-secondary'
            }`}
          >
            FACILITIES
          </button>
          <button
            onClick={() => handleLinkClick('gallery')}
            className={`font-headline text-xs font-black tracking-widest uppercase transition-colors cursor-pointer border-none bg-transparent ${
              currentPage === 'gallery' ? 'text-secondary' : 'text-slate-650 hover:text-secondary'
            }`}
          >
            GALLERY
          </button>
          <button
            onClick={() => handleLinkClick('contact')}
            className={`font-headline text-xs font-black tracking-widest uppercase transition-colors cursor-pointer border-none bg-transparent ${
              currentPage === 'contact' ? 'text-secondary' : 'text-slate-650 hover:text-secondary'
            }`}
          >
            CONTACT
          </button>
        </div>

        {/* Action Buttons */}
        <div className="flex items-center gap-3">
          <button
            onClick={handleShare}
            className="p-2 text-slate-500 hover:text-secondary rounded-full hover:bg-slate-50 transition-colors hidden sm:block cursor-pointer"
            title="Share Details"
          >
            <Share2 className="w-5 h-5" />
          </button>
          
          <button
            onClick={() => handleLinkClick('contact')}
            className="bg-primary hover:bg-secondary text-white px-5 md:px-6 py-2.5 rounded-lg font-headline text-xs font-bold tracking-widest hover:shadow-lg hover:shadow-secondary/20 transition-all active:scale-95 cursor-pointer pb-2.5 pt-2.5"
          >
            INQUIRE NOW
          </button>

          {/* Toggle Mobile Menu Button */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="p-2 text-slate-700 hover:text-secondary rounded-lg md:hidden transition-colors cursor-pointer"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer Navigation overlay */}
      {mobileMenuOpen && (
        <div className="absolute top-[100%] left-0 w-full bg-white border-b border-light-grey shadow-xl md:hidden z-40 transition-all">
          <div className="flex flex-col p-6 gap-4">
            <button
              onClick={() => handleLinkClick('home')}
              className={`font-headline text-left text-base font-bold tracking-wide py-2.5 border-b border-slate-50 cursor-pointer border-none bg-transparent ${
                currentPage === 'home' ? 'text-secondary' : 'text-primary'
              }`}
            >
              HOME
            </button>
            <button
              onClick={() => handleLinkClick('about')}
              className={`font-headline text-left text-base font-bold tracking-wide py-2.5 border-b border-slate-50 cursor-pointer border-none bg-transparent ${
                currentPage === 'about' ? 'text-secondary' : 'text-slate-600 hover:text-secondary'
              }`}
            >
              ABOUT OUR HAVEN
            </button>
            <button
              onClick={() => handleLinkClick('rooms')}
              className={`font-headline text-left text-base font-bold tracking-wide py-2.5 border-b border-slate-50 cursor-pointer border-none bg-transparent ${
                currentPage === 'rooms' ? 'text-secondary' : 'text-slate-600 hover:text-secondary'
              }`}
            >
              LUXURY ACCOMMODATIONS
            </button>
            <button
              onClick={() => handleLinkClick('facilities')}
              className={`font-headline text-left text-base font-bold tracking-wide py-2.5 border-b border-slate-50 cursor-pointer border-none bg-transparent ${
                currentPage === 'facilities' ? 'text-secondary' : 'text-slate-600 hover:text-secondary'
              }`}
            >
              REFINED FACILITIES
            </button>
            <button
              onClick={() => handleLinkClick('gallery')}
              className={`font-headline text-left text-base font-bold tracking-wide py-2.5 border-b border-slate-50 cursor-pointer border-none bg-transparent ${
                currentPage === 'gallery' ? 'text-secondary' : 'text-slate-600 hover:text-secondary'
              }`}
            >
              VISUAL JOURNEY
            </button>
            <button
              onClick={() => handleLinkClick('contact')}
              className={`font-headline text-left text-base font-bold tracking-wide py-2.5 cursor-pointer border-none bg-transparent ${
                currentPage === 'contact' ? 'text-secondary' : 'text-slate-600 hover:text-secondary'
              }`}
            >
              CONNECT WITH US
            </button>
          </div>
        </div>
      )}
    </nav>
  );
}
