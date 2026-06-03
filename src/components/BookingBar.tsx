import { useState, FormEvent } from 'react';
import { Calendar, User, Search, Calculator } from 'lucide-react';
import { ROOMS_DATA } from '../data';

interface BookingBarProps {
  onSearchInquiry: (params: { checkIn: string; checkOut: string; guests: number; roomType: string }) => void;
}

export default function BookingBar({ onSearchInquiry }: BookingBarProps) {
  // Set default dates: check-in is today, checkout is tomorrow
  const today = new Date().toISOString().split('T')[0];
  const tomorrow = new Date(Date.now() + 86400000).toISOString().split('T')[0];

  const [checkIn, setCheckIn] = useState(today);
  const [checkOut, setCheckOut] = useState(tomorrow);
  const [guests, setGuests] = useState(1);
  const [roomType, setRoomType] = useState('deluxe-premium');
  const [inquiryValueEstimated, setInquiryValueEstimated] = useState<number | null>(null);

  const calculateEstimate = () => {
    const start = new Date(checkIn);
    const end = new Date(checkOut);
    const diffTime = Math.abs(end.getTime() - start.getTime());
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24)) || 1;
    const room = ROOMS_DATA.find((r) => r.id === roomType);
    if (room) {
      setInquiryValueEstimated(room.startingPrice * diffDays);
    }
  };

  const handleSearch = (e: FormEvent) => {
    e.preventDefault();
    onSearchInquiry({ checkIn, checkOut, guests, roomType });
  };

  return (
    <div className="relative z-20 max-w-6xl mx-auto px-5 -mt-16">
      <div className="bg-white rounded-xl shadow-2xl p-6 md:p-8 border border-slate-100">
        <form onSubmit={handleSearch} className="grid grid-cols-1 md:grid-cols-4 gap-6 items-end">
          {/* Check-in Selector */}
          <div className="flex flex-col gap-2">
            <label className="text-secondary font-headline text-[10px] font-bold tracking-widest uppercase flex items-center gap-1.5">
              <Calendar className="w-3.5 h-3.5 text-secondary" /> ARRIVAL DATE
            </label>
            <input
              type="date"
              min={today}
              value={checkIn}
              onChange={(e) => {
                setCheckIn(e.target.value);
                if (e.target.value >= checkOut) {
                  const nextDay = new Date(new Date(e.target.value).getTime() + 86400000).toISOString().split('T')[0];
                  setCheckOut(nextDay);
                }
              }}
              className="w-full bg-slate-50 border border-slate-200 rounded-lg px-4 py-3 font-body text-sm text-slate-800 focus:outline-none focus:border-secondary focus:bg-white transition-all pointer-events-auto"
              required
            />
          </div>

          {/* Check-out Selector */}
          <div className="flex flex-col gap-2">
            <label className="text-slate-400 font-headline text-[10px] font-bold tracking-widest uppercase flex items-center gap-1.5">
              <Calendar className="w-3.5 h-3.5 text-slate-400" /> DEPARTURE DATE
            </label>
            <input
              type="date"
              min={checkIn}
              value={checkOut}
              onChange={(e) => setCheckOut(e.target.value)}
              className="w-full bg-slate-50 border border-slate-200 rounded-lg px-4 py-3 font-body text-sm text-slate-800 focus:outline-none focus:border-secondary focus:bg-white transition-all pointer-events-auto"
              required
            />
          </div>

          {/* Room Type Selector */}
          <div className="flex flex-col gap-2">
            <label className="text-slate-400 font-headline text-[10px] font-bold tracking-widest uppercase flex items-center gap-1.5">
              <User className="w-3.5 h-3.5 text-slate-400" /> ACCOMMODATION TYPE
            </label>
            <select
              value={roomType}
              onChange={(e) => setRoomType(e.target.value)}
              className="w-full bg-slate-50 border border-slate-200 rounded-lg px-4 py-3 font-body text-sm text-slate-800 focus:outline-none focus:border-secondary focus:bg-white transition-all pointer-events-auto"
            >
              {ROOMS_DATA.map((room) => (
                <option key={room.id} value={room.id}>
                  {room.name} (${room.startingPrice}/night)
                </option>
              ))}
            </select>
          </div>

          {/* Action Search Button */}
          <div className="flex flex-col md:flex-row gap-3">
            <button
              type="button"
              onClick={calculateEstimate}
              className="flex-1 border-2 border-slate-200 hover:border-slate-800 rounded-lg py-3 font-headline text-xs font-bold tracking-wider transition-colors inline-flex items-center justify-center gap-1.5 text-slate-700 hover:text-slate-900"
              title="Estimate custom stay pricing before requesting"
            >
              <Calculator className="w-4 h-4" /> ESTIMATE
            </button>
            <button
              type="submit"
              className="flex-[1.5] bg-secondary hover:bg-primary text-white hover:text-white py-3.5 px-6 rounded-lg font-headline text-xs font-bold tracking-widest transition-all shadow-md inline-flex items-center justify-center gap-2 cursor-pointer"
            >
              <Search className="w-4 h-4" /> INQUIRE ROOM
            </button>
          </div>
        </form>

        {/* Pricing Estimator visual info box */}
        {inquiryValueEstimated !== null && (
          <div className="mt-6 p-4 rounded-lg bg-secondary/5 border border-secondary/20 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3">
            <p className="font-body text-sm text-slate-600">
              Estimated price for stay duration based on base category rate:
            </p>
            <div className="flex items-center gap-3">
              <span className="font-headline text-2xl font-black text-secondary">
                ${inquiryValueEstimated} USD
              </span>
              <button
                type="submit"
                onClick={handleSearch}
                className="bg-primary hover:bg-secondary text-white text-xs font-bold font-headline py-1.5 px-4 rounded transition-colors"
              >
                PROCEED TO BOOKING
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
