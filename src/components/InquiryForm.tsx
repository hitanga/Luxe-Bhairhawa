import { useState, useEffect, FormEvent } from 'react';
import { Send, FileText, CheckCircle, Flame, Mail, Phone, MapPin, Map, Landmark } from 'lucide-react';
import { ROOMS_DATA } from '../data';
import { InquiryFormData } from '../types';

interface InquiryFormProps {
  preFilledRoomType?: string;
  preFilledNotes?: string;
}

export default function InquiryForm({ preFilledRoomType, preFilledNotes }: InquiryFormProps) {
  const [selectedRoomId, setSelectedRoomId] = useState('deluxe-premium');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [guests, setGuests] = useState(1);
  const [notes, setNotes] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [inquiryReceipt, setInquiryReceipt] = useState<any | null>(null);

  useEffect(() => {
    if (preFilledRoomType) {
      const match = ROOMS_DATA.find(
        (r) => r.name.toLowerCase() === preFilledRoomType.toLowerCase()
      );
      if (match) {
        setSelectedRoomId(match.id);
      }
    }
    if (preFilledNotes) {
      setNotes(preFilledNotes);
    }
  }, [preFilledRoomType, preFilledNotes]);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!name || !email) return;

    setIsSubmitting(true);

    // Simulate luxury booking engine API reply
    setTimeout(() => {
      const roomObj = ROOMS_DATA.find((r) => r.id === selectedRoomId);
      const uuid = Math.floor(100000 + Math.random() * 900000);
      
      setInquiryReceipt({
        id: `LX-${uuid}`,
        name,
        email,
        phone: phone || '+977 (Standard Contact)',
        roomName: roomObj ? roomObj.name : 'Deluxe Premium',
        price: roomObj ? roomObj.startingPrice : 75,
        guests,
        time: new Date().toLocaleTimeString(),
        date: new Date().toLocaleDateString()
      });

      setIsSubmitting(false);
      setName('');
      setEmail('');
      setPhone('');
      setNotes('');
    }, 1500);
  };

  return (
    <section className="py-24 bg-slate-50" id="contact">
      <div className="max-w-7xl mx-auto px-5 md:px-16">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-stretch">
          
          {/* Direct Address & Contact Channels */}
          <div>
            <span className="text-secondary font-headline text-xs font-bold tracking-[0.4em] uppercase mb-4 block">
              GET IN TOUCH
            </span>
            <h2 className="font-headline text-3xl md:text-4xl font-bold text-primary mb-12">
              Connect With Our Team
            </h2>

            <div className="space-y-10">
              {/* Channel 1 */}
              <div className="flex gap-6 items-start">
                <div className="w-14 h-14 bg-primary text-secondary rounded-2xl flex items-center justify-center shrink-0 shadow-md">
                  <Phone className="w-6 h-6" />
                </div>
                <div>
                  <h4 className="font-headline font-bold text-primary text-lg mb-1">Direct Lines</h4>
                  <p className="font-body text-slate-500 text-sm">
                    +977 71 500000 &bull; +977 9800000000
                  </p>
                  <p className="font-body text-xs text-slate-400 mt-1">Available 24 Hours for travel support.</p>
                </div>
              </div>

              {/* Channel 2 */}
              <div className="flex gap-6 items-start">
                <div className="w-14 h-14 bg-secondary text-primary rounded-2xl flex items-center justify-center shrink-0 shadow-lg shadow-secondary/10">
                  <Mail className="w-6 h-6 text-white" />
                </div>
                <div>
                  <h4 className="font-headline font-bold text-primary text-lg mb-1">Official Letters</h4>
                  <p className="font-body text-slate-500 text-sm">
                    info@luxebhairahawa.com &bull; booking@luxebhairahawa.com
                  </p>
                  <p className="font-body text-xs text-slate-400 mt-1">Expected reply time within 2 hours.</p>
                </div>
              </div>

              {/* Channel 3 */}
              <div className="flex gap-6 items-start">
                <div className="w-14 h-14 bg-primary text-secondary rounded-2xl flex items-center justify-center shrink-0 shadow-md">
                  <MapPin className="w-6 h-6" />
                </div>
                <div>
                  <h4 className="font-headline font-bold text-primary text-lg mb-1">Visit Us</h4>
                  <p className="font-body text-slate-500 text-sm">
                    Siddharthanagar-08, Bhairahawa, Lumbini, Nepal
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Interactive Enquiry Portal */}
          <div className="bg-white rounded-3xl p-8 md:p-10 border border-slate-200/50 shadow-xl flex flex-col justify-between">
            {inquiryReceipt ? (
              <div className="text-center py-10 animate-fade-in flex flex-col items-center justify-center">
                <div className="w-16 h-16 bg-emerald-50 text-emerald-600 rounded-full flex items-center justify-center mb-6 border border-emerald-150">
                  <CheckCircle className="w-8 h-8" />
                </div>
                
                <span className="text-[10px] uppercase font-headline tracking-widest font-bold text-secondary mb-1">
                  INQUIRY SUBMITTED SUCCESSFULLY
                </span>
                <h3 className="font-headline text-2xl font-black text-primary mb-6">
                  Thank You, {inquiryReceipt.name}
                </h3>

                {/* Luxury Receipt box */}
                <div className="bg-slate-50 rounded-xl p-5 border border-slate-200/50 text-left w-full space-y-3 mb-8">
                  <div className="flex justify-between text-xs text-slate-400 font-medium font-headline">
                    <span>INQUIRY NUMBER</span>
                    <span className="text-primary font-bold">{inquiryReceipt.id}</span>
                  </div>
                  <div className="flex justify-between text-xs text-slate-500 border-t border-slate-200/50 pt-2">
                    <span>ROOM REQUESTED</span>
                    <span className="text-primary font-bold">{inquiryReceipt.roomName}</span>
                  </div>
                  <div className="flex justify-between text-xs text-slate-500">
                    <span>VISITORS</span>
                    <span className="text-primary font-bold">{inquiryReceipt.guests} Guests</span>
                  </div>
                  <div className="flex justify-between text-xs text-slate-400 font-headline font-semibold pt-2 border-t border-slate-200/50">
                    <span>SUBMIT TIME</span>
                    <span>{inquiryReceipt.date} at {inquiryReceipt.time}</span>
                  </div>
                </div>

                <p className="font-body text-sm text-slate-500 mb-8 max-w-sm">
                  Our personal guest relations officer has received your stay variables and will contact you via <strong className="text-primary">{inquiryReceipt.email}</strong> within 1 hour.
                </p>

                <button
                  onClick={() => setInquiryReceipt(null)}
                  className="px-6 py-2.5 bg-slate-100 hover:bg-slate-200 rounded-lg text-xs font-headline font-bold tracking-wider uppercase text-slate-700 transition-colors cursor-pointer"
                >
                  Send another inquiry
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="flex flex-col gap-1">
                  <span className="text-secondary font-headline text-[10px] font-bold tracking-wider uppercase block">
                    Fast stay request
                  </span>
                  <h3 className="font-headline text-xl font-bold text-primary">
                    Submit Room Inquiry
                  </h3>
                </div>

                {/* Name */}
                <div className="flex flex-col gap-1.5 col-span-1 border-b border-light-grey pb-1">
                  <label className="text-[10px] uppercase font-headline tracking-widest text-slate-500 font-semibold">
                    YOUR FULL NAME
                  </label>
                  <input
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="w-full bg-transparent font-body text-sm text-slate-800 outline-none pb-1"
                    placeholder="e.g. David Chen"
                  />
                </div>

                {/* Contact grid */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  {/* Email */}
                  <div className="flex flex-col gap-1.5 pb-1">
                    <label className="text-[10px] uppercase font-headline tracking-widest text-slate-500 font-semibold">
                      EMAIL ADDRESS
                    </label>
                    <input
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="w-full bg-transparent font-body text-sm text-slate-800 outline-none pb-1"
                      placeholder="e.g. david@chen-capital.sg"
                    />
                  </div>
                  {/* Phone */}
                  <div className="flex flex-col gap-1.5 pb-1">
                    <label className="text-[10px] uppercase font-headline tracking-widest text-slate-500 font-bold">
                      PHONE NUMBER
                    </label>
                    <input
                      type="tel"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      className="w-full bg-transparent font-body text-sm text-slate-800 outline-none pb-1"
                      placeholder="e.g. +65 9123 4567"
                    />
                  </div>
                </div>

                {/* Dropdowns */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  {/* Room */}
                  <div className="flex flex-col gap-1.5 pb-1">
                    <label className="text-[10px] uppercase font-headline tracking-widest text-slate-400 font-bold">
                      TARGET ROOM TYPE
                    </label>
                    <select
                      value={selectedRoomId}
                      onChange={(e) => setSelectedRoomId(e.target.value)}
                      className="w-full bg-transparent font-body text-sm text-slate-800 outline-none cursor-pointer"
                    >
                      {ROOMS_DATA.map((r) => (
                        <option key={r.id} value={r.id}>
                          {r.name}
                        </option>
                      ))}
                    </select>
                  </div>
                  {/* Guests */}
                  <div className="flex flex-col gap-1.5 pb-1">
                    <label className="text-[10px] uppercase font-headline tracking-widest text-slate-400 font-bold">
                      GUEST CAPACITY
                    </label>
                    <select
                      value={guests}
                      onChange={(e) => setGuests(Number(e.target.value))}
                      className="w-full bg-transparent font-body text-sm text-slate-800 outline-none cursor-pointer"
                    >
                      <option value={1}>1 Guest</option>
                      <option value={2}>2 Guests</option>
                      <option value={3}>3 Guests</option>
                      <option value={4}>4 Guests</option>
                      <option value={5}>5+ Guests</option>
                    </select>
                  </div>
                </div>

                {/* Notes */}
                <div className="flex flex-col gap-1.5 pb-1">
                  <label className="text-[10px] uppercase font-headline tracking-widest text-slate-400 font-bold">
                    SPECIAL REQUESTS OR TRAVEL DEPARTURE DATES
                  </label>
                  <textarea
                    rows={2}
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    className="w-full bg-transparent font-body text-sm text-slate-800 outline-none resize-none border-b border-slate-100"
                    placeholder="e.g. Require high floor rooms / pick up details..."
                  />
                </div>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full bg-primary hover:bg-secondary text-white hover:text-white py-4 rounded-xl font-headline text-xs font-bold tracking-widest uppercase transition-all shadow-md inline-flex items-center justify-center gap-2 pointer-events-auto cursor-pointer"
                >
                  <Send className="w-4 h-4" />
                  {isSubmitting ? 'PROCESSING STAY DATA...' : 'SUBMIT DIRECT INQUIRY'}
                </button>
              </form>
            )}
          </div>

        </div>
      </div>
    </section>
  );
}
