import React, { useState } from 'react';
import { FISH_MARKET_ITEMS, FishMarketItem } from '../data';
import { Anchor, MapPin, Sparkles, CheckCircle2 } from 'lucide-react';

interface FishMarketProps {
  onOpenReservation: () => void;
}

export const FishMarketNav: React.FC<FishMarketProps> = ({ onOpenReservation }) => {
  const [activeFish, setActiveFish] = useState<FishMarketItem>(FISH_MARKET_ITEMS[0]);

  return (
    <section id="fish-market" className="py-20 bg-[#F7F1E5] text-[#2B1B17] relative overflow-hidden">
      
      {/* Background Subtle Wave Accents */}
      <div className="absolute top-1/4 left-0 w-96 h-96 bg-[#C89B3C]/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-1/3 right-0 w-80 h-80 bg-[#7A1F1F]/10 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#7A1F1F] border border-[#C89B3C]/50 text-[#C89B3C] text-xs uppercase tracking-widest font-bold mb-4">
            <Anchor size={14} />
            <span>FISH MARKET NAVIGATION</span>
          </div>
          <h2 className="font-heading text-3xl sm:text-5xl font-bold mb-4 tracking-tight text-[#2B1B17]">
            The Pristine River Catch Display
          </h2>
          <p className="font-body text-base sm:text-lg text-[#2B1B17]/80 font-light">
            In Bengal, selecting the perfect fish is an art form mastered over decades. Click through our interactive catch basket below to explore our legendary river imports and their signature preparation styles.
          </p>
        </div>

        {/* Fish Navigation Buttons Bar */}
        <div className="flex items-center justify-center flex-wrap gap-3 sm:gap-4 max-w-5xl mx-auto mb-12">
          {FISH_MARKET_ITEMS.map((fish) => {
            const isActive = activeFish.id === fish.id;
            return (
              <button
                key={fish.id}
                onClick={() => setActiveFish(fish)}
                className={`flex items-center gap-2 px-6 py-3 rounded-full font-heading text-base sm:text-lg font-bold transition-all duration-300 shadow-md hover:scale-105 ${
                  isActive
                    ? 'bg-[#7A1F1F] text-[#F7F1E5] border-2 border-[#C89B3C] shadow-xl ring-2 ring-[#C89B3C]/40'
                    : 'bg-[#F7F1E5] text-[#2B1B17] border border-[#C89B3C]/50 hover:border-[#7A1F1F] hover:bg-[#7A1F1F]/10'
                }`}
              >
                <span>{fish.name.split(' ')[0]}</span>
                <span className={`font-bengali text-sm px-2 py-0.5 rounded-full ${isActive ? 'bg-[#C89B3C] text-[#2B1B17]' : 'bg-[#7A1F1F]/10 text-[#7A1F1F]'}`}>
                  {fish.bengaliName}
                </span>
              </button>
            );
          })}
        </div>

        {/* Active Fish Showcase Card */}
        <div className="max-w-5xl mx-auto bg-[#2B1B17] text-[#F7F1E5] rounded-3xl overflow-hidden shadow-2xl border-4 border-[#C89B3C] grid grid-cols-1 lg:grid-cols-2 animate-fade-in items-center">
          
          {/* Image Container */}
          <div className="relative h-72 sm:h-96 lg:h-full w-full overflow-hidden">
            <img 
              src={activeFish.image} 
              alt={activeFish.name} 
              className="w-full h-full object-cover transition-transform duration-700 ease-out hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#2B1B17] via-[#2B1B17]/40 to-transparent lg:bg-gradient-to-r lg:from-transparent lg:via-[#2B1B17]/40 lg:to-[#2B1B17]" />
            
            <div className="absolute top-6 left-6 px-4 py-1.5 rounded-full bg-[#7A1F1F]/90 text-[#C89B3C] font-bold text-xs uppercase tracking-widest backdrop-blur-sm border border-[#C89B3C]/50 flex items-center gap-1.5 shadow-lg">
              <MapPin size={14} />
              <span>Catch: {activeFish.catchOrigin}</span>
            </div>
          </div>

          {/* Details Content Container */}
          <div className="p-8 sm:p-10 flex flex-col justify-between">
            <div>
              <div className="flex items-center gap-3 mb-2">
                <span className="font-bengali text-3xl font-bold text-[#C89B3C]">{activeFish.bengaliName}</span>
                <span className="text-xs uppercase font-bold tracking-widest text-[#C89B3C]">
                  • {activeFish.title}
                </span>
              </div>
              
              <h3 className="font-heading text-3xl sm:text-4xl font-bold text-[#F7F1E5] mb-4">
                {activeFish.name}
              </h3>

              <p className="font-body text-base text-[#F7F1E5]/85 leading-relaxed mb-6">
                {activeFish.description}
              </p>

              {/* Legendary Preparations Box */}
              <div className="mb-6 p-5 rounded-2xl bg-[#F7F1E5]/10 border border-[#C89B3C]/30 backdrop-blur-sm">
                <h4 className="font-heading text-lg font-bold text-[#C89B3C] mb-3 flex items-center gap-2">
                  <Sparkles size={18} />
                  <span>Legendary Royal Preparations</span>
                </h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {activeFish.legendaryPreps.map((prep) => (
                    <div key={prep} className="flex items-center gap-2 text-sm text-[#F7F1E5]/90 font-medium">
                      <CheckCircle2 size={16} className="text-[#C89B3C] shrink-0" />
                      <span>{prep}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Pairing text */}
              <div className="pt-4 border-t border-[#C89B3C]/30 mb-8">
                <span className="text-xs uppercase tracking-wider font-bold text-[#C89B3C] block mb-1">
                  Sommelier / Staple Pairing
                </span>
                <p className="text-sm sm:text-base text-[#F7F1E5]/90 font-semibold">
                  ✨ {activeFish.pairing}
                </p>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row items-center gap-4">
              <button
                onClick={onOpenReservation}
                className="w-full sm:w-auto px-8 py-3.5 rounded-full bg-[#C89B3C] hover:bg-[#D9B77A] text-[#2B1B17] font-bold text-base shadow-xl transition-all hover:scale-105 text-center"
              >
                Reserve Table for {activeFish.name.split(' ')[0]}
              </button>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
};
