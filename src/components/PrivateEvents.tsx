import React from 'react';
import { PRIVATE_EVENTS_INFO } from '../data';
import { Users } from 'lucide-react';

interface EventsProps {
  onOpenReservation: () => void;
}

export const PrivateEvents: React.FC<EventsProps> = ({ onOpenReservation }) => {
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
            <Users size={14} />
            <span>PRIVATE CELEBRATIONS & BANQUETS</span>
          </div>
          <h2 className="font-heading text-3xl sm:text-5xl font-bold mb-4 tracking-tight text-[#F7F1E5]">
            {PRIVATE_EVENTS_INFO.headline}
          </h2>
          <p className="font-body text-base sm:text-lg text-[#F7F1E5]/80 font-light">
            {PRIVATE_EVENTS_INFO.subheadline}
          </p>
        </div>

        {/* Event Spaces Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
          {PRIVATE_EVENTS_INFO.spaces.map((space) => (
            <div 
              key={space.name} 
              className="bg-[#F7F1E5] text-[#2B1B17] rounded-3xl overflow-hidden shadow-2xl border-2 border-[#C89B3C]/40 hover:border-[#C89B3C] transition-all flex flex-col group transform hover:-translate-y-1"
            >
              {/* Image Container */}
              <div className="relative h-60 w-full overflow-hidden bg-[#2B1B17]/20">
                <img
                  src={space.image}
                  alt={space.name}
                  className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#2B1B17]/80 via-transparent to-transparent opacity-90" />
                
                <div className="absolute top-4 right-4 px-3.5 py-1 rounded-full bg-[#7A1F1F] text-[#C89B3C] font-bold text-xs uppercase tracking-wider border border-[#C89B3C]/50 shadow-md">
                  {space.capacity}
                </div>

                <div className="absolute bottom-4 left-4 right-4">
                  <h4 className="font-heading text-xl font-bold text-[#F7F1E5]">
                    {space.name}
                  </h4>
                </div>
              </div>

              {/* Space Details */}
              <div className="p-6 sm:p-8 flex flex-col justify-between flex-grow">
                <p className="font-body text-sm text-[#2B1B17]/85 leading-relaxed mb-6">
                  {space.description}
                </p>

                <button
                  onClick={onOpenReservation}
                  className="w-full py-3 rounded-full bg-[#7A1F1F] hover:bg-[#7A1F1F]/90 text-[#F7F1E5] border border-[#C89B3C] font-bold text-sm shadow-md transition-all hover:scale-105"
                >
                  Inquire Space Availability
                </button>
              </div>

            </div>
          ))}
        </div>

        {/* Direct Event Contact Banner */}
        <div className="max-w-4xl mx-auto p-8 rounded-3xl bg-[#7A1F1F] text-[#F7F1E5] border-2 border-[#C89B3C] shadow-2xl flex flex-col sm:flex-row items-center justify-between gap-6 text-center sm:text-left">
          <div>
            <h4 className="font-heading text-2xl font-bold mb-2 text-[#C89B3C]">
              Custom Catering & Outdoor Mahabhoj
            </h4>
            <p className="text-sm text-[#F7F1E5]/90 max-w-xl leading-relaxed">
              Hosting a wedding or corporate summit at your own venue? Our Master Khansamas will set up live traditional kitchens at your location.
            </p>
          </div>
          <button
            onClick={onOpenReservation}
            className="px-8 py-3.5 rounded-full bg-[#C89B3C] hover:bg-[#D9B77A] text-[#2B1B17] font-bold text-base shadow-xl shrink-0 transition-transform hover:scale-105"
          >
            Request Banquet Catalog
          </button>
        </div>

      </div>
    </section>
  );
};
