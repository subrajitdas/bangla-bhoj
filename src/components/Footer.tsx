import React from 'react';
import { Heart } from 'lucide-react';

interface FooterProps {
  onOpenReservation: () => void;
}

export const Footer: React.FC<FooterProps> = ({ onOpenReservation }) => {
  return (
    <footer className="bg-[#2B1B17] text-[#F7F1E5] relative overflow-hidden pt-16 pb-12 border-t-4 border-[#C89B3C]">
      
      {/* Background Subtle Monogram */}
      <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 opacity-5 font-bengali text-[24rem] pointer-events-none select-none">
        ভোজ
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          
          {/* Col 1: Brand Info */}
          <div className="space-y-4">
            <div className="flex items-center gap-2">
              <span className="font-heading text-2xl font-bold tracking-wider text-[#C89B3C]">
                BANGLA BHOJ
              </span>
              <span className="text-xs font-semibold px-2 py-0.5 rounded-full bg-[#7A1F1F] text-[#F7F1E5] border border-[#C89B3C]/40">
                HERITAGE
              </span>
            </div>
            <span className="font-bengali text-sm text-[#F7F1E5]/90 tracking-widest block">
              বাংলা ভোজ • আগরতলা, ত্রিপুরা
            </span>
            <p className="font-body text-sm text-[#F7F1E5]/80 leading-relaxed font-light pt-2">
              Agartala's premier Bengali heritage restaurant — reflecting the deep culture, traditions, hospitality, and culinary richness of Bengal in the heart of Tripura.
            </p>
          </div>

          {/* Col 2: Quick Navigation */}
          <div>
            <h4 className="font-heading text-lg font-bold text-[#C89B3C] mb-6 border-b border-[#C89B3C]/30 pb-2">
              Heritage Navigation
            </h4>
            <ul className="space-y-3 text-sm text-[#F7F1E5]/90">
              <li><a href="#story" className="hover:text-[#C89B3C] transition-colors">Our Zamindari Story</a></li>
              <li><a href="#signatures" className="hover:text-[#C89B3C] transition-colors">Signature Dishes</a></li>
              <li><a href="#menu" className="hover:text-[#C89B3C] transition-colors">Heritage Book Menu</a></li>
              <li><a href="#fish-market" className="hover:text-[#C89B3C] transition-colors">Fish Market Nav</a></li>
              <li><a href="#thali" className="hover:text-[#C89B3C] transition-colors">The Thali Journey</a></li>
              <li><a href="#events" className="hover:text-[#C89B3C] transition-colors">Festive & Durga Puja</a></li>
              <li><a href="#visit" className="hover:text-[#C89B3C] transition-colors">Location & Virtual Map</a></li>
            </ul>
          </div>

          {/* Col 3: Hours & Reservation */}
          <div>
            <h4 className="font-heading text-lg font-bold text-[#C89B3C] mb-6 border-b border-[#C89B3C]/30 pb-2">
              Dining Desks
            </h4>
            <p className="text-sm text-[#F7F1E5]/90 mb-2 font-medium">Lunch: 12:00 PM - 3:30 PM</p>
            <p className="text-sm text-[#F7F1E5]/90 mb-4 font-medium">Dinner: 7:00 PM - 11:30 PM</p>
            
            <button
              onClick={onOpenReservation}
              className="w-full py-2.5 rounded-full bg-[#7A1F1F] hover:bg-[#7A1F1F]/90 text-[#F7F1E5] border border-[#C89B3C] font-bold text-sm shadow-md transition-all"
            >
              Reserve Digital Table
            </button>
          </div>

          {/* Col 4: Newsletter / Epicurean Club */}
          <div>
            <h4 className="font-heading text-lg font-bold text-[#C89B3C] mb-6 border-b border-[#C89B3C]/30 pb-2">
              The Zamindar Epicurean Club
            </h4>
            <p className="text-xs text-[#F7F1E5]/80 mb-4 leading-relaxed">
              Subscribe to receive exclusive invitations to our seasonal Hilsa festivals, winter Nolen Gur pop-ups, and special cultural evenings.
            </p>
            
            <form onSubmit={(e) => { e.preventDefault(); alert('Sukriya! You have been successfully enrolled in the Zamindar Epicurean Club.'); }} className="space-y-3">
              <input 
                type="email" 
                placeholder="Enter your email address" 
                required
                className="w-full px-4 py-2.5 rounded-xl bg-white/10 border border-[#C89B3C]/50 text-[#F7F1E5] placeholder-[#F7F1E5]/50 text-sm focus:outline-none focus:ring-2 focus:ring-[#C89B3C]"
              />
              <button
                type="submit"
                className="w-full py-2.5 rounded-xl bg-[#C89B3C] hover:bg-[#D9B77A] text-[#2B1B17] font-bold text-sm transition-all shadow-md"
              >
                Join Heritage Roster
              </button>
            </form>
          </div>

        </div>

        {/* Terracotta Bottom Pattern Separator */}
        <div className="h-2 bg-[#7A1F1F] border-y border-[#C89B3C]/40 flex items-center justify-around overflow-hidden mb-8">
          {[...Array(30)].map((_, i) => (
            <div key={i} className="w-1 h-1 rotate-45 bg-[#C89B3C] inline-block mx-2" />
          ))}
        </div>

        {/* Bottom Bar */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#F7F1E5]/60 font-light">
          <p>© 2026 Bangla Bhoj Heritage Restaurant, Agartala, Tripura. All Rights Reserved.</p>
          <p className="flex items-center gap-1">
            <span>Crafted with</span>
            <Heart size={12} className="text-[#C89B3C] fill-[#C89B3C]" />
            <span>for authentic Bengali heritage dining in Agartala & beyond.</span>
          </p>
          <div className="flex gap-4 font-medium text-[#F7F1E5]/80">
            <a href="#" className="hover:underline">Privacy & Security Policy</a>
            <a href="#" className="hover:underline">Terms of Hospitality</a>
          </div>
        </div>

      </div>
    </footer>
  );
};
