import { useState, FormEvent } from 'react';
import { Mail, Globe, Share2, Send, Heart } from 'lucide-react';

interface FooterProps {
  onNavigate: (page: string) => void;
}

export default function Footer({ onNavigate }: FooterProps) {
  const [newsletterEmail, setNewsletterEmail] = useState('');
  const [subscribedMessage, setSubscribedMessage] = useState('');

  const handleSubscribe = (e: FormEvent) => {
    e.preventDefault();
    if (!newsletterEmail) return;
    setSubscribedMessage('Subscribed! Thank you.');
    setNewsletterEmail('');
    setTimeout(() => setSubscribedMessage(''), 4000);
  };

  return (
    <footer className="bg-[#0f172a] text-slate-400 pt-20 pb-10">
      <div className="grid grid-cols-1 md:grid-cols-4 gap-12 px-5 md:px-16 max-w-7xl mx-auto border-b border-white/5 pb-16">
        
        {/* Brand Block */}
        <div className="col-span-1 flex flex-col gap-6 text-left">
          <button
            onClick={() => onNavigate('home')}
            className="flex flex-col text-left cursor-pointer bg-transparent border-none p-0 inline-block"
          >
            <span className="font-headline text-3xl font-black text-white tracking-widest uppercase">
              LUXE
            </span>
            <span className="font-headline text-xs font-bold text-secondary tracking-[0.4em] uppercase -mt-1 pl-0.5">
              BHAIRAHAWA
            </span>
          </button>
          <p className="font-body text-xs leading-relaxed max-w-xs text-slate-400/80">
            Redefining the landscape of luxury and heritage in western Nepal. Experience world-class hospitality in the magnificent city of Gautam Buddha.
          </p>
          <div className="flex gap-3">
            <button
              onClick={() => onNavigate('gallery')}
              className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center hover:bg-white/5 hover:text-white transition-all text-slate-400 cursor-pointer"
            >
              <Globe className="w-4 h-4" />
            </button>
            <button
              onClick={() => onNavigate('contact')}
              className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center hover:bg-white/5 hover:text-white transition-all text-slate-400 cursor-pointer"
            >
              <Share2 className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Discovery Links */}
        <div className="text-left">
          <h6 className="font-headline text-white font-bold text-xs tracking-widest mb-6 uppercase">
            DISCOVER
          </h6>
          <ul className="space-y-3 font-body text-xs">
            <li>
              <button
                onClick={() => onNavigate('about')}
                className="text-slate-400/80 hover:text-secondary transition-all cursor-pointer bg-transparent border-none p-0 text-left"
              >
                About Our Story
              </button>
            </li>
            <li>
              <button
                onClick={() => onNavigate('rooms')}
                className="text-slate-400/80 hover:text-secondary transition-all cursor-pointer bg-transparent border-none p-0 text-left"
              >
                Luxury Suites
              </button>
            </li>
            <li>
              <button
                onClick={() => onNavigate('facilities')}
                className="text-slate-400/80 hover:text-secondary transition-all cursor-pointer bg-transparent border-none p-0 text-left"
              >
                Resort Amenities
              </button>
            </li>
            <li>
              <button
                onClick={() => onNavigate('gallery')}
                className="text-slate-400/80 hover:text-secondary transition-all cursor-pointer bg-transparent border-none p-0 text-left"
              >
                Visual Gallery
              </button>
            </li>
          </ul>
        </div>

        {/* Information sitemap */}
        <div className="text-left">
          <h6 className="font-headline text-white font-bold text-xs tracking-widest mb-6 uppercase">
            RESOURCES
          </h6>
          <ul className="space-y-3 font-body text-xs">
            <li>
              <button
                onClick={() => onNavigate('home')}
                className="text-slate-400/80 hover:text-secondary transition-all cursor-pointer bg-transparent border-none p-0 text-left"
              >
                Maya Devi Temple Guide
              </button>
            </li>
            <li>
              <button
                onClick={() => onNavigate('contact')}
                className="text-slate-400/80 hover:text-secondary transition-all cursor-pointer bg-transparent border-none p-0 text-left"
              >
                Gautam Buddha Airport
              </button>
            </li>
            <li>
              <button
                onClick={() => onNavigate('contact')}
                className="text-slate-400/80 hover:text-secondary transition-all cursor-pointer bg-transparent border-none p-0 text-left"
              >
                Traveler Guidelines
              </button>
            </li>
            <li>
              <button
                onClick={() => onNavigate('contact')}
                className="text-slate-400/80 hover:text-secondary transition-all cursor-pointer bg-transparent border-none p-0 text-left"
              >
                Direct Contact Center
              </button>
            </li>
          </ul>
        </div>

        {/* Newsletter subscription channel */}
        <div className="text-left">
          <h6 className="font-headline text-white font-bold text-xs tracking-widest mb-6 uppercase">
            THE JOURNAL
          </h6>
          <p className="font-body text-xs text-slate-400/70 mb-4 leading-relaxed/relaxed">
            Receive curated hospitality updates and seasonal luxury package offers directly to your inbox.
          </p>
          <form onSubmit={handleSubscribe} className="flex gap-2">
            <input
              type="email"
              required
              className="bg-white/5 border border-white/10 rounded-lg px-3 py-2 w-full text-xs text-white focus:ring-0 focus:border-secondary transition-colors font-body outline-none"
              placeholder="Your Email"
              value={newsletterEmail}
              onChange={(e) => setNewsletterEmail(e.target.value)}
            />
            <button
              type="submit"
              className="px-3.5 py-2.5 rounded-lg bg-secondary text-white hover:bg-white hover:text-primary transition-all flex items-center justify-center cursor-pointer"
            >
              <Send className="w-3.5 h-3.5" />
            </button>
          </form>

          {subscribedMessage && (
            <span className="text-[10px] text-emerald-400 font-semibold font-headline inline-block mt-2">
              {subscribedMessage}
            </span>
          )}
        </div>

      </div>

      {/* Copyblock footer section */}
      <div className="px-5 md:px-16 max-w-7xl mx-auto pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
        <span className="font-body text-[10px] text-slate-500 tracking-widest uppercase">
          &copy; 2026 LUXE BHAIRAHAWA. ALL RIGHTS RESERVED.
        </span>
        <div className="flex items-center gap-1.5 text-[10px] font-headline font-bold text-slate-500 tracking-widest uppercase">
          <span>Powered with</span>
          <Heart className="w-3 h-3 text-red-500 fill-red-500" />
          <span>by NepalLuxury &bull; hospitality services</span>
        </div>
      </div>
    </footer>
  );
}
