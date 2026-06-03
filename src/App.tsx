import { useState } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import BookingBar from './components/BookingBar';
import AboutSection from './components/AboutSection';
import RoomsSection from './components/RoomsSection';
import FacilitiesSection from './components/FacilitiesSection';
import InteractiveGallery from './components/InteractiveGallery';
import AttractionsSection from './components/AttractionsSection';
import GuestVoices from './components/GuestVoices';
import InquiryForm from './components/InquiryForm';
import FAQSection from './components/FAQSection';
import Footer from './components/Footer';

// Pages
import AboutPage from './pages/AboutPage';
import RoomsPage from './pages/RoomsPage';
import FacilitiesPage from './pages/FacilitiesPage';
import GalleryPage from './pages/GalleryPage';
import ContactPage from './pages/ContactPage';

export default function App() {
  const [currentPage, setCurrentPage] = useState<'home' | 'about' | 'rooms' | 'facilities' | 'gallery' | 'contact'>('home');
  const [inquiryRoomType, setInquiryRoomType] = useState<string>('');
  const [inquiryCustomNotes, setInquiryCustomNotes] = useState<string>('');

  const handleNavigate = (page: string) => {
    setCurrentPage(page as any);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Click on "Inquire Now" button in Header or other general buttons
  const handleOpenInquiry = (roomName?: string) => {
    if (roomName) {
      setInquiryRoomType(roomName);
    }
    setInquiryCustomNotes('');
    handleNavigate('contact');
  };

  // Search in BookingBar on Home Page
  const handleBookingSearchInquiry = (params: { checkIn: string; checkOut: string; guests: number; roomType: string }) => {
    // Convert room slot id to descriptive label
    let descriptiveName = 'Deluxe Premium Suite';
    if (params.roomType === 'standard-suite') descriptiveName = 'Standard Suite';
    if (params.roomType === 'family-grand') descriptiveName = 'Family Grand Suite';

    setInquiryRoomType(descriptiveName);
    const dateMessage = `Requested Dates: Check-in ${params.checkIn}, Check-out ${params.checkOut} for ${params.guests} guests.`;
    setInquiryCustomNotes(dateMessage);
    handleNavigate('contact');
  };

  // General inquiry click inside home suite list card
  const handleHomeSuiteInquiry = (roomName: string) => {
    setInquiryRoomType(roomName);
    setInquiryCustomNotes('Inquiry raised from homepage suites quick catalog.');
    handleNavigate('contact');
  };

  // Complex pre-selection booking checkout from RoomsPage
  const handleSelectRoomInquiry = (roomName: string, extrasNotes?: string) => {
    setInquiryRoomType(roomName);
    if (extrasNotes) {
      setInquiryCustomNotes(extrasNotes);
    } else {
      setInquiryCustomNotes('');
    }
    handleNavigate('contact');
  };

  return (
    <div className="min-h-screen bg-surface flex flex-col selection:bg-secondary/30 selection:text-primary">
      {/* 1. Header Navigation - persistent across all pages */}
      <Header 
        currentPage={currentPage} 
        onNavigate={handleNavigate} 
        onOpenInquiry={handleOpenInquiry} 
      />

      {/* 2. Main Page Render stack */}
      <main className="flex-1">
        {currentPage === 'home' && (
          <div className="animate-fade-in">
            {/* Hero banner */}
            <Hero onOpenInquiry={() => handleOpenInquiry()} />

            {/* Search parameters booking widget */}
            <BookingBar onSearchInquiry={handleBookingSearchInquiry} />

            {/* About Our Story summary block */}
            <AboutSection onNavigate={handleNavigate} />

            {/* Suites & Accommodations quick catalog */}
            <RoomsSection onSelectInquire={handleHomeSuiteInquiry} onNavigate={handleNavigate} />

            {/* Facilities summary item block */}
            <FacilitiesSection onNavigate={handleNavigate} />

            {/* Gallery visual summaries list */}
            <InteractiveGallery onNavigate={handleNavigate} />

            {/* Attractions and pilgrimage points map guide */}
            <AttractionsSection />

            {/* Guest voice notes slider */}
            <GuestVoices />

            {/* Preloaded quick inquiry form */}
            <div id="contact-wrapper">
              <div className="text-center bg-slate-50 pt-24 -mb-24">
                <span className="text-secondary font-headline text-xs font-bold tracking-[0.4em] uppercase mb-4 block">
                  FAST INQUIRY
                </span>
                <h2 className="font-headline text-3xl font-black text-primary">
                  Ready to Experience Luxe?
                </h2>
                <p className="font-body text-slate-500 text-xs mt-3">
                  Submit a quick stay inquiry below and receive comprehensive rates and guidelines.
                </p>
              </div>
              <InquiryForm preFilledRoomType={inquiryRoomType} preFilledNotes={inquiryCustomNotes} />
            </div>

            {/* Helpful traveler FAQs accordions */}
            <FAQSection />
          </div>
        )}

        {currentPage === 'about' && (
          <AboutPage />
        )}

        {currentPage === 'rooms' && (
          <RoomsPage onSelectInquire={handleSelectRoomInquiry} />
        )}

        {currentPage === 'facilities' && (
          <FacilitiesPage />
        )}

        {currentPage === 'gallery' && (
          <GalleryPage />
        )}

        {currentPage === 'contact' && (
          <ContactPage 
            preFilledRoomType={inquiryRoomType} 
            onNavigateHome={() => handleNavigate('home')} 
          />
        )}
      </main>

      {/* 3. Footer Area - persistent across all pages */}
      <Footer onNavigate={handleNavigate} />
    </div>
  );
}
