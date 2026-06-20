import React from 'react';
import { INGREDIENT_JOURNEY } from '../data';
import { Wheat, MapPin, Sparkles } from 'lucide-react';

export const IngredientJourney: React.FC = () => {
  return (
    <section className="py-20 bg-[#2B1B17] text-[#F7F1E5] relative overflow-hidden">
      
      {/* Terracotta Top Pattern Separator */}
      <div className="absolute top-0 left-0 right-0 h-3 bg-[#7A1F1F] border-b border-[#C89B3C]/40 flex items-center justify-around overflow-hidden z-10">
        {[...Array(24)].map((_, i) => (
          <div key={i} className="w-2 h-2 rotate-45 bg-[#C89B3C] inline-block mx-2" />
        ))}
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-6">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#7A1F1F] border border-[#C89B3C]/50 text-[#C89B3C] text-xs uppercase tracking-widest font-bold mb-4">
            <Wheat size={14} />
            <span>THE INGREDIENT JOURNEY</span>
          </div>
          <h2 className="font-heading text-3xl sm:text-5xl font-bold mb-4 tracking-tight text-[#F7F1E5]">
            Uncompromised Bengal Heritage Sourcing
          </h2>
          <p className="font-body text-base sm:text-lg text-[#F7F1E5]/80 font-light">
            An authentic Bengali feast cannot exist without native ingredients cultivated in the fertile delta of West Bengal. Take a glimpse into our uncompromising procurement journey.
          </p>
        </div>

        {/* Ingredients Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {INGREDIENT_JOURNEY.map((item) => (
            <div 
              key={item.name} 
              className="bg-[#F7F1E5] text-[#2B1B17] rounded-3xl overflow-hidden shadow-2xl border-2 border-[#C89B3C]/40 hover:border-[#C89B3C] transition-all flex flex-col sm:flex-row group"
            >
              {/* Ingredient Image */}
              <div className="w-full sm:w-5/12 relative h-56 sm:h-auto overflow-hidden bg-[#2B1B17]/20 shrink-0">
                <img
                  src={item.image}
                  alt={item.name}
                  className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#2B1B17]/80 via-transparent to-transparent sm:hidden" />
                <div className="absolute bottom-4 left-4 sm:hidden text-[#F7F1E5]">
                  <span className="font-bengali text-xl font-bold text-[#C89B3C]">{item.bengaliName}</span>
                  <h4 className="font-heading text-lg font-bold">{item.name}</h4>
                </div>
              </div>

              {/* Ingredient Info */}
              <div className="p-6 sm:p-8 flex flex-col justify-between flex-grow">
                <div>
                  <div className="hidden sm:flex items-center gap-3 mb-1">
                    <span className="font-bengali text-2xl font-bold text-[#7A1F1F]">{item.bengaliName}</span>
                  </div>
                  
                  <h3 className="font-heading text-2xl font-bold text-[#2B1B17] mb-2 hidden sm:block">
                    {item.name}
                  </h3>

                  <div className="flex items-center gap-1.5 text-xs uppercase tracking-wider font-bold text-[#7A1F1F] mb-3">
                    <MapPin size={14} />
                    <span>{item.origin}</span>
                  </div>

                  <p className="font-body text-sm text-[#2B1B17]/85 leading-relaxed mb-4">
                    {item.description}
                  </p>
                </div>

                <div className="pt-4 border-t border-[#C89B3C]/30 bg-[#7A1F1F]/5 p-3 rounded-xl">
                  <span className="text-xs uppercase tracking-wider font-bold text-[#7A1F1F] block mb-1 flex items-center gap-1">
                    <Sparkles size={12} />
                    <span>Flavor & Aroma Profile</span>
                  </span>
                  <p className="text-xs sm:text-sm text-[#2B1B17]/90 font-semibold italic">
                    "{item.profile}"
                  </p>
                </div>
              </div>

            </div>
          ))}
        </div>

      </div>
    </section>
  );
};
