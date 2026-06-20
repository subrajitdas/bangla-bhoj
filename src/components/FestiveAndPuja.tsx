import React, { useState } from 'react';
import { FESTIVE_CALENDAR, FestiveEvent } from '../data';
import { Calendar, Sparkles, CheckCircle2, Award } from 'lucide-react';

interface FestiveProps {
  onOpenReservation: () => void;
}

export const FestiveAndPuja: React.FC<FestiveProps> = ({ onOpenReservation }) => {
  const [activeEvent, setActiveEvent] = useState<FestiveEvent>(FESTIVE_CALENDAR[2]); // Default to Durga Puja

  return (
    <section id="events" className="py-20 bg-[#F7F1E5] text-[#2B1B17] relative overflow-hidden">
      
      {/* Background Ornate Glow */}
      <div className="absolute top-1/4 right-0 w-80 h-80 bg-[#C89B3C]/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-1/3 left-0 w-96 h-96 bg-[#7A1F1F]/10 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#7A1F1F] border border-[#C89B3C]/50 text-[#C89B3C] text-xs uppercase tracking-widest font-bold mb-4">
            <Calendar size={14} />
            <span>ANNUAL FESTIVE CALENDAR</span>
          </div>
          <h2 className="font-heading text-3xl sm:text-5xl font-bold mb-4 tracking-tight text-[#2B1B17]">
            Festive Bengal: Celebrating Life & Food
          </h2>
          <p className="font-body text-base sm:text-lg text-[#2B1B17]/80 font-light">
            In Bengal, the proverb "Baro Mashe Tero Parbon" (Thirteen festivals in twelve months) holds true. Explore our grand seasonal feasting lineups and special Puja menus below.
          </p>
        </div>

        {/* Calendar Navigation Buttons Bar */}
        <div className="flex items-center justify-center flex-wrap gap-3 sm:gap-4 max-w-5xl mx-auto mb-12">
          {FESTIVE_CALENDAR.map((ev) => {
            const isActive = activeEvent.id === ev.id;
            return (
              <button
                key={ev.id}
                onClick={() => setActiveEvent(ev)}
                className={`flex items-center gap-2 px-6 py-3 rounded-full font-heading text-base sm:text-lg font-bold transition-all duration-300 shadow-md hover:scale-105 ${
                  isActive
                    ? 'bg-[#7A1F1F] text-[#F7F1E5] border-2 border-[#C89B3C] shadow-xl ring-2 ring-[#C89B3C]/40'
                    : 'bg-[#F7F1E5] text-[#2B1B17] border border-[#C89B3C]/50 hover:border-[#7A1F1F] hover:bg-[#7A1F1F]/10'
                }`}
              >
                <span>{ev.name.split(' ')[0]}</span>
                <span className={`font-bengali text-sm px-2 py-0.5 rounded-full ${isActive ? 'bg-[#C89B3C] text-[#2B1B17]' : 'bg-[#7A1F1F]/10 text-[#7A1F1F]'}`}>
                  {ev.bengaliName}
                </span>
              </button>
            );
          })}
        </div>

        {/* Active Event Card */}
        <div className="max-w-5xl mx-auto bg-[#2B1B17] text-[#F7F1E5] rounded-3xl overflow-hidden shadow-2xl border-4 border-[#C89B3C] grid grid-cols-1 lg:grid-cols-2 animate-fade-in items-center mb-20">
          
          {/* Event Details Content */}
          <div className="p-8 sm:p-10 flex flex-col justify-between">
            <div>
              <div className="flex items-center gap-3 mb-2">
                <span className="font-bengali text-3xl font-bold text-[#C89B3C]">{activeEvent.bengaliName}</span>
                <span className="text-xs uppercase font-bold tracking-widest text-[#C89B3C] bg-[#7A1F1F] px-3 py-1 rounded-full border border-[#C89B3C]/50">
                  {activeEvent.season}
                </span>
              </div>
              
              <h3 className="font-heading text-3xl sm:text-4xl font-bold text-[#F7F1E5] mb-4">
                {activeEvent.name}
              </h3>

              <p className="font-body text-base text-[#F7F1E5]/85 leading-relaxed mb-6">
                {activeEvent.description}
              </p>

              {/* Special Menu Basket */}
              <div className="mb-6 p-5 rounded-2xl bg-[#F7F1E5]/10 border border-[#C89B3C]/30 backdrop-blur-sm">
                <h4 className="font-heading text-lg font-bold text-[#C89B3C] mb-3 flex items-center gap-2">
                  <Sparkles size={18} />
                  <span>Specially Curated Menu Array</span>
                </h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {activeEvent.specialMenu.map((item) => (
                    <div key={item} className="flex items-center gap-2 text-sm text-[#F7F1E5]/90 font-medium">
                      <CheckCircle2 size={16} className="text-[#C89B3C] shrink-0" />
                      <span>{item}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Highlight text */}
              <div className="pt-4 border-t border-[#C89B3C]/30 mb-8">
                <span className="text-xs uppercase tracking-wider font-bold text-[#C89B3C] block mb-1">
                  Festive Experience Highlight
                </span>
                <p className="text-sm sm:text-base text-[#F7F1E5]/90 font-semibold italic">
                  ✨ {activeEvent.highlight}
                </p>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row items-center gap-4">
              <button
                onClick={onOpenReservation}
                className="w-full sm:w-auto px-8 py-3.5 rounded-full bg-[#C89B3C] hover:bg-[#D9B77A] text-[#2B1B17] font-bold text-base shadow-xl transition-all hover:scale-105 text-center"
              >
                Reserve Table for {activeEvent.name.split(' ')[0]} Feast
              </button>
            </div>
          </div>

          {/* Event Image Banner */}
          <div className="relative h-72 sm:h-96 lg:h-full w-full overflow-hidden">
            <img 
              src={activeEvent.id === 'durga-puja' ? "https://images.pexels.com/photos/31836726/pexels-photo-31836726.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=800&w=1200" : "https://images.pexels.com/photos/32083366/pexels-photo-32083366.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=800&w=1200"} 
              alt={activeEvent.name} 
              className="w-full h-full object-cover transition-transform duration-700 ease-out hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#2B1B17] via-[#2B1B17]/40 to-transparent lg:bg-gradient-to-l lg:from-transparent lg:via-[#2B1B17]/40 lg:to-[#2B1B17]" />
            
            <div className="absolute bottom-6 right-6 left-6 text-[#F7F1E5] text-right lg:hidden">
              <span className="font-heading text-2xl font-bold">{activeEvent.name}</span>
            </div>
          </div>

        </div>

        {/* Durga Puja Dedicated Showcase Banner */}
        <div className="max-w-5xl mx-auto p-8 sm:p-12 rounded-3xl bg-gradient-to-r from-[#7A1F1F] via-[#7A1F1F]/95 to-[#B85C38] text-[#F7F1E5] border-4 border-[#C89B3C] shadow-2xl relative overflow-hidden">
          <div className="absolute top-0 right-0 opacity-10 font-bengali text-9xl pointer-events-none select-none">
            দুর্গা
          </div>
          
          <div className="relative z-10 max-w-2xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#2B1B17] text-[#C89B3C] text-xs uppercase tracking-widest font-bold mb-4 border border-[#C89B3C]/50">
              <Award size={14} />
              <span>CULTURAL CROWN JEWEL</span>
            </div>
            
            <h3 className="font-heading text-3xl sm:text-5xl font-bold mb-4 text-[#F7F1E5]">
              Durga Puja Grand Autumn Mahabhoj
            </h3>
            
            <p className="font-body text-base sm:text-lg text-[#F7F1E5]/90 mb-6 font-light leading-relaxed">
              Every autumn, our Zamindar courtyard transforms into a divine celebration of the Goddess's return. We feature traditional Dhunuchi dance performances, live classical sitar strings, and an unlimited authentic 21-course Mahabhoj Thali.
            </p>

            <div className="flex items-center gap-4">
              <button
                onClick={onOpenReservation}
                className="px-8 py-3.5 rounded-full bg-[#C89B3C] hover:bg-[#D9B77A] text-[#2B1B17] font-bold text-base shadow-xl transition-all hover:scale-105"
              >
                Inquire Special Puja Table Seating
              </button>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
};
