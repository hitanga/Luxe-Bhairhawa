import { useState, useRef, FormEvent } from 'react';
import { Star, ChevronLeft, ChevronRight, CornerDownRight, Quote, PlusCircle } from 'lucide-react';
import { REVIEWS_DATA } from '../data';
import { Review } from '../types';

export default function GuestVoices() {
  const [reviews, setReviews] = useState<Review[]>(REVIEWS_DATA);
  const [authorName, setAuthorName] = useState('');
  const [origin, setOrigin] = useState('');
  const [rating, setRating] = useState(5);
  const [text, setText] = useState('');
  const [showReviewForm, setShowReviewForm] = useState(false);
  const [submittedReviewMessage, setSubmittedReviewMessage] = useState('');

  const sliderRef = useRef<HTMLDivElement>(null);

  const slideLeft = () => {
    if (sliderRef.current) {
      sliderRef.current.scrollBy({ left: -350, behavior: 'smooth' });
    }
  };

  const slideRight = () => {
    if (sliderRef.current) {
      sliderRef.current.scrollBy({ left: 350, behavior: 'smooth' });
    }
  };

  const handleReviewSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!authorName || !text) return;

    const newReview: Review = {
      id: `rev-${Date.now()}`,
      author: authorName,
      location: origin || 'Verified Guest',
      rating,
      avatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&w=150&q=80',
      text,
      date: new Date().toISOString().split('T')[0]
    };

    setReviews([newReview, ...reviews]);
    setAuthorName('');
    setOrigin('');
    setRating(5);
    setText('');
    setSubmittedReviewMessage('Thank you very much for submitting your verified review!');
    setTimeout(() => {
      setSubmittedReviewMessage('');
      setShowReviewForm(false);
    }, 3000);
  };

  return (
    <section className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-5 md:px-16">
        
        {/* Title elements */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
          <div className="max-w-xl">
            <span className="text-secondary font-headline text-xs font-bold tracking-[0.4em] uppercase mb-4 block">
              GUEST VOICES
            </span>
            <h2 className="font-headline text-3xl md:text-4xl font-bold text-primary">
              Unforgettable Experiences
            </h2>
          </div>

          <div className="flex items-center gap-4">
            <button
              onClick={() => setShowReviewForm(!showReviewForm)}
              className="px-5 py-2.5 bg-slate-50 border border-slate-200 hover:border-slate-800 rounded-lg text-xs font-headline font-bold uppercase tracking-widest inline-flex items-center gap-2 transition-all cursor-pointer"
            >
              <PlusCircle className="w-4 h-4 text-secondary" /> WRITE REVIEW
            </button>
            <div className="flex gap-2">
              <button
                onClick={slideLeft}
                className="w-11 h-11 rounded-full border border-slate-200 flex items-center justify-center hover:bg-primary hover:text-white transition-all focus:outline-none cursor-pointer"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
              <button
                onClick={slideRight}
                className="w-11 h-11 rounded-full border border-slate-200 flex items-center justify-center hover:bg-primary hover:text-white transition-all focus:outline-none cursor-pointer"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>
          </div>
        </div>

        {/* Optional Review write form block */}
        {showReviewForm && (
          <div className="mb-12 bg-slate-50 rounded-xl p-8 border border-slate-200/50 max-w-2xl mx-auto animate-fade-in">
            <h3 className="font-headline font-bold text-lg text-primary mb-4 flex items-center gap-2">
              <CornerDownRight className="w-4 h-4 text-secondary" /> Submit Your Luxury Feedback
            </h3>
            
            {submittedReviewMessage ? (
              <p className="font-body text-sm font-semibold text-emerald-600 bg-emerald-50 border border-emerald-200 rounded-lg p-4 text-center">
                {submittedReviewMessage}
              </p>
            ) : (
              <form onSubmit={handleReviewSubmit} className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="flex flex-col gap-1.5">
                    <label className="text-[10px] uppercase font-headline tracking-widest text-slate-400 font-bold">Your Name</label>
                    <input
                      type="text"
                      className="bg-white border border-slate-200 rounded-lg px-4 py-2.5 font-body text-sm text-slate-800 focus:outline-none focus:border-secondary"
                      value={authorName}
                      onChange={(e) => setAuthorName(e.target.value)}
                      placeholder="e.g. John Doe"
                      required
                    />
                  </div>
                  <div className="flex flex-col gap-1.5">
                    <label className="text-[10px] uppercase font-headline tracking-widest text-slate-400 font-bold">Country of Origin</label>
                    <input
                      type="text"
                      className="bg-white border border-slate-200 rounded-lg px-4 py-2.5 font-body text-sm text-slate-800 focus:outline-none focus:border-secondary"
                      value={origin}
                      onChange={(e) => setOrigin(e.target.value)}
                      placeholder="e.g. United Kingdom"
                    />
                  </div>
                </div>

                <div className="flex flex-col gap-1.5">
                  <label className="text-[10px] uppercase font-headline tracking-widest text-slate-400 font-bold">Rating Details</label>
                  <div className="flex gap-2">
                    {[1, 2, 3, 4, 5].map((i) => (
                      <button
                        type="button"
                        key={i}
                        onClick={() => setRating(i)}
                        className="text-yellow-400 hover:scale-110 transition-transform focus:outline-none p-1"
                      >
                        <Star className={`w-6 h-6 ${i <= rating ? 'fill-yellow-400' : 'text-slate-200'}`} />
                      </button>
                    ))}
                  </div>
                </div>

                <div className="flex flex-col gap-1.5">
                  <label className="text-[10px] uppercase font-headline tracking-widest text-slate-400 font-bold">Detailed Review text</label>
                  <textarea
                    rows={3}
                    className="bg-white border border-slate-200 rounded-lg px-4 py-2.5 font-body text-sm text-slate-800 focus:outline-none focus:border-secondary resize-none"
                    value={text}
                    onChange={(e) => setText(e.target.value)}
                    placeholder="Enter details of your travel experience..."
                    required
                  />
                </div>

                <button
                  type="submit"
                  className="w-full bg-primary hover:bg-secondary text-white py-3 rounded-lg font-headline text-xs font-bold tracking-widest uppercase transition-colors pointer-events-auto cursor-pointer"
                >
                  Submit Verified Review
                </button>
              </form>
            )}
          </div>
        )}

        {/* Carousel element horizontal layout */}
        <div
          ref={sliderRef}
          className="flex gap-8 overflow-x-auto pb-12 no-scrollbar snap-x scroll-smooth cursor-grab active:cursor-grabbing"
        >
          {reviews.map((rev) => {
            return (
              <div
                key={rev.id}
                className="min-w-[320px] md:min-w-[480px] bg-slate-50 p-10 md:p-12 rounded-3xl snap-center border border-slate-100 relative"
              >
                <Quote className="absolute top-10 right-10 text-secondary/15 w-24 h-24 stroke-[1]" />
                
                {/* Visual Stars */}
                <div className="flex gap-1 mb-6">
                  {Array.from({ length: rev.rating }).map((_, idx) => (
                    <Star key={idx} className="w-4 h-4 text-secondary fill-secondary" />
                  ))}
                  {Array.from({ length: 5 - rev.rating }).map((_, idx) => (
                    <Star key={idx} className="w-4 h-4 text-slate-200" />
                  ))}
                </div>

                <p className="font-body text-slate-600 text-base italic mb-8 leading-relaxed relative z-10">
                  "{rev.text}"
                </p>

                {/* Profile row */}
                <div className="flex items-center gap-4 relative z-10">
                  <img
                    alt={rev.author}
                    className="w-12 h-12 rounded-full object-cover ring-2 ring-white shadow-md bg-slate-200"
                    src={rev.avatar}
                  />
                  <div>
                    <h5 className="font-headline font-bold text-primary text-sm">
                      {rev.author}
                    </h5>
                    <span className="font-body text-xs text-slate-400">
                      {rev.location}
                    </span>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
