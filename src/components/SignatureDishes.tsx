import React, { useState } from 'react';
import { SIGNATURE_DISHES, Dish } from '../data';
import { BookOpen, X, UtensilsCrossed, Calendar } from 'lucide-react';

interface SignatureProps {
  onOpenReservation: () => void;
}

export const SignatureDishes: React.FC<SignatureProps> = ({ onOpenReservation }) => {
  const [selectedDish, setSelectedDish] = useState<Dish | null>(null);

  return (
    <section id="signatures" className="py-20 bg-[#2B1B17] text-[#F7F1E5] relative overflow-hidden">
      
      {/* Terracotta Top Border Pattern */}
      <div className="absolute top-0 left-0 right-0 h-3 bg-[#7A1F1F] border-b border-[#C89B3C]/40 flex items-center justify-around overflow-hidden z-10">
        {[...Array(30)].map((_, i) => (
          <div key={i} className="w-1.5 h-1.5 rotate-45 bg-[#C89B3C] inline-block mx-2" />
        ))}
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-6">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#7A1F1F] border border-[#C89B3C]/50 text-[#C89B3C] text-xs uppercase tracking-widest font-bold mb-4">
            <UtensilsCrossed size={14} />
            <span>HEIRLOOM HERITAGE RECIPES</span>
          </div>
          <h2 className="font-heading text-3xl sm:text-5xl font-bold mb-4 tracking-tight text-[#F7F1E5]">
            Our Masterpiece Signature Dishes
          </h2>
          <p className="font-body text-base sm:text-lg text-[#F7F1E5]/80 font-light">
            Legendary culinary icons of Bengal, slow-cooked to perfection. Click on any dish to explore its centuries-old recipe story and royal pairing recommendations.
          </p>
        </div>

        {/* Interactive Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {SIGNATURE_DISHES.map((dish) => (
            <div
              key={dish.id}
              onClick={() => setSelectedDish(dish)}
              className="group relative bg-[#F7F1E5] text-[#2B1B17] rounded-2xl overflow-hidden shadow-xl border-2 border-[#C89B3C]/40 hover:border-[#C89B3C] hover:shadow-2xl hover:shadow-[#C89B3C]/10 transition-all duration-300 cursor-pointer flex flex-col transform hover:-translate-y-1"
            >
              {/* Image Container with Zoom effect */}
              <div className="relative h-60 w-full overflow-hidden bg-[#2B1B17]/20">
                <img
                  src={dish.image}
                  alt={dish.name}
                  className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#2B1B17]/80 via-transparent to-transparent opacity-80 group-hover:opacity-90 transition-opacity" />
                
                {/* Veg / Non-Veg Badge */}
                <div className="absolute top-4 left-4 px-3 py-1 rounded-full bg-[#2B1B17]/90 text-white text-xs font-semibold backdrop-blur-sm border border-[#C89B3C]/50 flex items-center gap-1.5">
                  <span className={`w-2.5 h-2.5 rounded-full ${dish.isVegetarian ? 'bg-green-500' : 'bg-red-500'}`} />
                  <span>{dish.isVegetarian ? 'Vegetarian' : 'Non-Vegetarian'}</span>
                </div>

                {/* Price Tag */}
                <div className="absolute top-4 right-4 px-3.5 py-1 rounded-full bg-[#7A1F1F] text-[#F7F1E5] font-bold text-sm border border-[#C89B3C] shadow-md">
                  {dish.price}
                </div>

                {/* Bengali Title overlay */}
                <div className="absolute bottom-4 left-4 right-4 flex justify-between items-end">
                  <span className="font-bengali text-2xl font-bold text-[#C89B3C] drop-shadow-md">
                    {dish.bengaliName}
                  </span>
                  <span className="text-xs font-medium bg-[#C89B3C] text-[#2B1B17] px-2 py-1 rounded-md opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center gap-1">
                    <BookOpen size={12} />
                    <span>View Lore</span>
                  </span>
                </div>
              </div>

              {/* Card Content */}
              <div className="p-6 flex flex-col flex-grow">
                <div className="flex items-center justify-between mb-2">
                  <h3 className="font-heading text-xl font-bold text-[#2B1B17] group-hover:text-[#7A1F1F] transition-colors">
                    {dish.name}
                  </h3>
                </div>
                
                <p className="font-body text-sm text-[#2B1B17]/80 leading-relaxed mb-4 flex-grow">
                  {dish.description}
                </p>

                <div className="pt-4 border-t border-[#C89B3C]/30 flex items-center justify-between text-xs font-semibold text-[#7A1F1F]">
                  <span>✨ {dish.category}</span>
                  <span className="group-hover:translate-x-1 transition-transform inline-block font-bold">
                    Explore Recipe Story →
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Call to action at bottom */}
        <div className="mt-16 text-center">
          <button
            onClick={onOpenReservation}
            className="inline-flex items-center gap-2 px-8 py-4 rounded-full bg-[#C89B3C] hover:bg-[#D9B77A] text-[#2B1B17] font-bold text-base shadow-xl hover:shadow-[#C89B3C]/20 transition-all hover:scale-105 duration-200"
          >
            <Calendar size={20} className="text-[#2B1B17]" />
            <span>Reserve Table for Signature Feasting</span>
          </button>
        </div>

      </div>

      {/* Recipe Story Modal */}
      {selectedDish && (
        <div 
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#2B1B17]/80 backdrop-blur-sm animate-fade-in"
          onClick={() => setSelectedDish(null)}
        >
          <div 
            className="bg-[#F7F1E5] text-[#2B1B17] rounded-2xl max-w-2xl w-full overflow-hidden shadow-2xl border-4 border-[#C89B3C] relative transform transition-all"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Modal Image Header */}
            <div className="relative h-64 sm:h-72 w-full">
              <img
                src={selectedDish.image}
                alt={selectedDish.name}
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#2B1B17] via-[#2B1B17]/40 to-transparent" />
              
              <button
                onClick={() => setSelectedDish(null)}
                className="absolute top-4 right-4 p-2 rounded-full bg-[#2B1B17]/80 text-[#F7F1E5] hover:bg-[#7A1F1F] hover:text-[#C89B3C] transition-colors border border-[#C89B3C]/50 z-10"
              >
                <X size={20} />
              </button>

              <div className="absolute bottom-6 left-6 right-6 text-[#F7F1E5]">
                <div className="flex items-center gap-2 mb-1">
                  <span className="font-bengali text-2xl font-bold text-[#C89B3C]">{selectedDish.bengaliName}</span>
                  <span className="text-xs bg-[#7A1F1F] text-[#F7F1E5] px-2.5 py-0.5 rounded-full border border-[#C89B3C]/50 font-semibold">
                    {selectedDish.category}
                  </span>
                </div>
                <h3 className="font-heading text-3xl font-bold">{selectedDish.name}</h3>
                <p className="text-sm text-[#C89B3C] font-semibold mt-1">Authentic Royal Preparation • {selectedDish.price}</p>
              </div>
            </div>

            {/* Modal Body Content */}
            <div className="p-6 sm:p-8 space-y-6">
              
              <div>
                <h4 className="font-heading text-lg font-bold text-[#7A1F1F] mb-2 flex items-center gap-2">
                  <UtensilsCrossed size={18} />
                  <span>Culinary Masterpiece Description</span>
                </h4>
                <p className="text-[#2B1B17]/90 text-base leading-relaxed">
                  {selectedDish.description}
                </p>
              </div>

              {selectedDish.history && (
                <div className="p-5 rounded-xl bg-[#7A1F1F]/10 border border-[#7A1F1F]/20">
                  <h4 className="font-heading text-lg font-bold text-[#7A1F1F] mb-2 flex items-center gap-2">
                    <BookOpen size={18} />
                    <span>Traditional Recipe Story & Lore</span>
                  </h4>
                  <p className="text-[#2B1B17]/85 text-sm sm:text-base leading-relaxed italic">
                    "{selectedDish.history}"
                  </p>
                </div>
              )}

              {selectedDish.pairing && (
                <div className="border-t border-[#C89B3C]/40 pt-4">
                  <h4 className="font-heading text-sm uppercase tracking-wider font-bold text-[#2B1B17] mb-1">
                    Ideal Beverage / Staple Pairing
                  </h4>
                  <p className="text-[#7A1F1F] font-semibold text-sm sm:text-base">
                    ✨ {selectedDish.pairing}
                  </p>
                </div>
              )}

              <div className="pt-4 flex items-center justify-end gap-4 border-t border-[#C89B3C]/20">
                <button
                  onClick={() => setSelectedDish(null)}
                  className="px-6 py-2.5 rounded-full bg-gray-200 text-[#2B1B17] hover:bg-gray-300 font-semibold text-sm transition-colors"
                >
                  Close
                </button>
                <button
                  onClick={() => { setSelectedDish(null); onOpenReservation(); }}
                  className="px-6 py-2.5 rounded-full bg-[#7A1F1F] hover:bg-[#7A1F1F]/90 text-[#F7F1E5] border border-[#C89B3C] font-semibold text-sm shadow-lg transition-transform hover:scale-105"
                >
                  Reserve Table for this Dish
                </button>
              </div>

            </div>

          </div>
        </div>
      )}

    </section>
  );
};
