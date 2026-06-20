import React, { useState } from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { OurStory } from './components/OurStory';
import { SignatureDishes } from './components/SignatureDishes';
import { ThaliJourney } from './components/ThaliJourney';
import { InteractiveMenu } from './components/InteractiveMenu';
import { FishMarketNav } from './components/FishMarketNav';
import { IngredientJourney } from './components/IngredientJourney';
import { FestiveAndPuja } from './components/FestiveAndPuja';
import { QuoteGenerator } from './components/QuoteGenerator';
import { GalleryAndReviews } from './components/GalleryAndReviews';
import { PrivateEvents } from './components/PrivateEvents';
import { VisitUs } from './components/VisitUs';
import { Footer } from './components/Footer';
import { ReservationModal } from './components/ReservationModal';

export const App: React.FC = () => {
  const [isReservationOpen, setIsReservationOpen] = useState(false);

  const openReservation = () => setIsReservationOpen(true);
  const closeReservation = () => setIsReservationOpen(false);

  return (
    <div className="min-h-screen bg-[#F7F1E5] text-[#2B1B17] font-body selection:bg-[#7A1F1F] selection:text-[#F7F1E5]">
      {/* Premium Sticky Navigation */}
      <Navbar onOpenReservation={openReservation} />

      {/* Cinematic Hero Section */}
      <Hero onOpenReservation={openReservation} />

      {/* Our Zamindar Story Section */}
      <OurStory />

      {/* Signature Dishes with Interactive Lore Modal */}
      <SignatureDishes onOpenReservation={openReservation} />

      {/* The Bengali Thali Gastronomic Timeline */}
      <ThaliJourney />

      {/* Interactive Heritage Book Menu */}
      <InteractiveMenu onOpenReservation={openReservation} />

      {/* Animated Fish Market Inspired Menu Navigation */}
      <FishMarketNav onOpenReservation={openReservation} />

      {/* Uncompromised Bengal Heritage Ingredient Journey */}
      <IngredientJourney />

      {/* Festive Bengali Calendar & Durga Puja Special Showcase */}
      <FestiveAndPuja onOpenReservation={openReservation} />

      {/* Interactive Bengali Quote Generator */}
      <QuoteGenerator />

      {/* Masonry Gallery & Premium Customer Reviews Carousel */}
      <GalleryAndReviews />

      {/* Private Celebrations & Banquets */}
      <PrivateEvents onOpenReservation={openReservation} />

      {/* Visit Us • Interactive Map • Hours • Directions */}
      <VisitUs />

      {/* Heritage Footer */}
      <Footer onOpenReservation={openReservation} />

      {/* Secure Digital & WhatsApp Reservation Modal */}
      <ReservationModal isOpen={isReservationOpen} onClose={closeReservation} />
    </div>
  );
};

export default App;
