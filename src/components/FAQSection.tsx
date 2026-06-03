import { useState } from 'react';
import { HelpCircle, ChevronDown, CheckSquare, ShieldCheck } from 'lucide-react';
import { FAQ_DATA } from '../data';

export default function FAQSection() {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  const toggleFAQ = (index: number) => {
    setActiveIndex(activeIndex === index ? null : index);
  };

  return (
    <section className="py-24 bg-white" id="faq">
      <div className="max-w-4xl mx-auto px-5">
        
        {/* Title elements */}
        <div className="text-center mb-16">
          <span className="text-secondary font-headline text-xs font-bold tracking-[0.4em] uppercase mb-4 block">
            COMMON QUESTIONS
          </span>
          <h2 className="font-headline text-3xl font-bold text-primary">
            Traveler's Assistance &amp; FAQ
          </h2>
          <p className="font-body text-slate-500 text-sm mt-4">
            Essential guidelines to prepare for your premium journey to Bhairahawa and historic Lumbini.
          </p>
        </div>

        {/* Accordions */}
        <div className="space-y-4">
          {FAQ_DATA.map((faq, idx) => {
            const isOpen = activeIndex === idx;
            return (
              <div
                key={idx}
                className="border border-slate-100 rounded-xl overflow-hidden transition-all duration-300"
              >
                <button
                  onClick={() => toggleFAQ(idx)}
                  className="w-full flex justify-between items-center p-6 text-left hover:bg-slate-55/40 bg-white transition-colors focus:outline-none"
                >
                  <div className="flex items-center gap-3.5 pr-4">
                    <HelpCircle className="w-5 h-5 text-secondary shrink-0" />
                    <span className="font-headline font-bold text-slate-800 text-sm md:text-base">
                      {faq.question}
                    </span>
                  </div>
                  <ChevronDown className={`w-5 h-5 text-slate-400 transition-transform duration-300 ${isOpen ? 'transform rotate-180 text-secondary' : ''}`} />
                </button>

                {isOpen && (
                  <div className="p-6 bg-slate-50 border-t border-slate-100 font-body text-slate-600 text-sm leading-relaxed animate-fade-in">
                    {faq.answer}
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* Travel safety quick info notice */}
        <div className="mt-12 bg-secondary/5 rounded-xl p-5 border border-secondary/20 flex gap-4 items-center">
          <ShieldCheck className="w-8 h-8 text-secondary shrink-0" />
          <p className="font-body text-xs text-slate-600 leading-relaxed">
            <strong>Pilgrimage Etiquette:</strong> When visiting temple structures inside the Lumbini development zone, shoulders and knees must remain covered out of respect. Standard photography is permitted, but drones require specific civil-aviation permits.
          </p>
        </div>

      </div>
    </section>
  );
}
