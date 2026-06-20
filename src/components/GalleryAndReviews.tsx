import React, { useState } from 'react';
import { GALLERY_ITEMS, CUSTOMER_REVIEWS } from '../data';
import { Image as ImageIcon, Star, Quote as QuoteIcon, ChevronLeft, ChevronRight, CheckCircle2 } from 'lucide-react';

export const GalleryAndReviews: React.FC = () => {
  const [activeTab, setActiveTab] = useState<string>('All');
  const [reviewIndex, setReviewIndex] = useState<number>(0);

  const filterCategories = ['All', 'Food', 'Interior', 'Traditional Decor', 'Family Dining', 'Festive Celebrations'];

  const filteredGallery = activeTab === 'All' 
    ? GALLERY_ITEMS 
    : GALLERY_ITEMS.filter(item => item.category === activeTab);

  const currentReview = CUSTOMER_REVIEWS[reviewIndex];

  const handleNextReview = () => {
    setReviewIndex((prev) => (prev + 1) % CUSTOMER_REVIEWS.length);
  };

  const handlePrevReview = () => {
    setReviewIndex((prev) => (prev - 1 + CUSTOMER_REVIEWS.length) % CUSTOMER_REVIEWS.length);
  };

  return (
    <section id="gallery" className="py-20 bg-[#F7F1E5] text-[#2B1B17] relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Gallery Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#7A1F1F] border border-[#C89B3C]/50 text-[#C89B3C] text-xs uppercase tracking-widest font-bold mb-4">
            <ImageIcon size={14} />
            <span>HERITAGE MASONRY GALLERY</span>
          </div>
          <h2 className="font-heading text-3xl sm:text-5xl font-bold mb-4 tracking-tight text-[#2B1B17]">
            Visual Feasting & Heritage Ambience
          </h2>
          <p className="font-body text-base sm:text-lg text-[#2B1B17]/80 font-light">
            Step inside our historic Zamindar mansion and inspect our perfectly plated royal delicacies. Use the filters below to explore specific viewpoints.
          </p>
        </div>

        {/* Gallery Filter Tabs */}
        <div className="flex items-center justify-center flex-wrap gap-2 sm:gap-3 mb-12">
          {filterCategories.map((cat) => {
            const isActive = activeTab === cat;
            return (
              <button
                key={cat}
                onClick={() => setActiveTab(cat)}
                className={`px-5 py-2.5 rounded-full font-semibold text-sm transition-all duration-200 shadow-md ${
                  isActive
                    ? 'bg-[#7A1F1F] text-[#F7F1E5] border-2 border-[#C89B3C] shadow-lg scale-105'
                    : 'bg-[#F7F1E5] text-[#2B1B17] border border-[#C89B3C]/50 hover:border-[#7A1F1F] hover:bg-[#7A1F1F]/10'
                }`}
              >
                {cat}
              </button>
            );
          })}
        </div>

        {/* Masonry Layout Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-24">
          {filteredGallery.map((item) => (
            <div 
              key={item.id} 
              className="group relative bg-[#2B1B17] rounded-2xl overflow-hidden shadow-xl border-4 border-[#C89B3C]/40 hover:border-[#C89B3C] transition-all duration-500 aspect-[4/3]"
            >
              <img
                src={item.image}
                alt={item.title}
                className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#2B1B17]/90 via-[#2B1B17]/30 to-transparent opacity-80 group-hover:opacity-90 transition-opacity" />
              
              <div className="absolute bottom-6 left-6 right-6 text-white transform translate-y-2 group-hover:translate-y-0 transition-transform">
                <span className="text-xs uppercase tracking-widest font-bold text-[#C89B3C] bg-[#7A1F1F] px-3 py-1 rounded-full border border-[#C89B3C]/50 inline-block mb-2 shadow-md">
                  {item.category}
                </span>
                <h4 className="font-heading text-xl font-bold block text-[#F7F1E5]">
                  {item.title}
                </h4>
              </div>
            </div>
          ))}
        </div>

        {/* Customer Reviews Section (Premium Carousel) */}
        <div className="pt-16 border-t-2 border-[#C89B3C]/40">
          
          <div className="text-center max-w-2xl mx-auto mb-12">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#7A1F1F] border border-[#C89B3C]/50 text-[#C89B3C] text-xs uppercase tracking-widest font-bold mb-4">
              <QuoteIcon size={14} />
              <span>TESTIMONIALS & TRUST</span>
            </div>
            <h3 className="font-heading text-3xl sm:text-4xl font-bold mb-4 text-[#2B1B17]">
              Voices of Our Honored Guests
            </h3>
            <p className="font-body text-base text-[#2B1B17]/80 font-light">
              We measure our success by the absolute satisfaction of the families, connoisseurs, and travelers who grace our tables.
            </p>
          </div>

          {/* Premium Carousel Card */}
          <div className="max-w-4xl mx-auto bg-[#2B1B17] text-[#F7F1E5] p-8 sm:p-14 rounded-3xl shadow-2xl border-4 border-[#C89B3C] relative overflow-hidden">
            
            {/* Navigation Arrows */}
            <div className="absolute top-1/2 left-2 sm:left-4 transform -translate-y-1/2 z-10">
              <button
                onClick={handlePrevReview}
                className="p-2 sm:p-3 rounded-full bg-[#F7F1E5] text-[#2B1B17] hover:bg-[#C89B3C] transition-colors border-2 border-[#C89B3C] shadow-lg"
                title="Previous Review"
              >
                <ChevronLeft size={22} />
              </button>
            </div>
            <div className="absolute top-1/2 right-2 sm:right-4 transform -translate-y-1/2 z-10">
              <button
                onClick={handleNextReview}
                className="p-2 sm:p-3 rounded-full bg-[#F7F1E5] text-[#2B1B17] hover:bg-[#C89B3C] transition-colors border-2 border-[#C89B3C] shadow-lg"
                title="Next Review"
              >
                <ChevronRight size={22} />
              </button>
            </div>

            {/* Carousel Review Content */}
            <div className="max-w-2xl mx-auto text-center px-6 sm:px-12 animate-fade-in">
              
              <div className="flex items-center justify-center gap-1 mb-6">
                {[...Array(currentReview.rating)].map((_, i) => (
                  <Star key={i} size={22} className="text-[#C89B3C] fill-[#C89B3C]" />
                ))}
              </div>

              <p className="font-heading text-lg sm:text-2xl font-semibold text-[#F7F1E5] mb-8 leading-relaxed italic">
                "{currentReview.text}"
              </p>

              <div className="flex items-center justify-center gap-2 text-[#C89B3C] mb-1">
                <CheckCircle2 size={16} className="text-[#25D366]" />
                <span className="text-xs uppercase font-bold tracking-widest">Verified Epicurean Guest</span>
              </div>

              <h4 className="font-heading text-2xl font-bold text-[#F7F1E5]">
                {currentReview.name}
              </h4>
              <p className="text-sm text-[#F7F1E5]/80 mt-1 font-medium">
                {currentReview.location} • <span className="text-[#C89B3C]">{currentReview.visitType}</span> ({currentReview.date})
              </p>
            </div>

            {/* Carousel indicator dots */}
            <div className="flex justify-center items-center gap-2 mt-10">
              {CUSTOMER_REVIEWS.map((_, idx) => (
                <button
                  key={idx}
                  onClick={() => setReviewIndex(idx)}
                  className={`w-3 h-3 rounded-full transition-all ${
                    idx === reviewIndex ? 'bg-[#C89B3C] w-8' : 'bg-[#F7F1E5]/40 hover:bg-[#F7F1E5]'
                  }`}
                />
              ))}
            </div>

          </div>

        </div>

      </div>
    </section>
  );
};
