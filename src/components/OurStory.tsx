import React from 'react';
import { ShieldCheck, Flame } from 'lucide-react';

export const OurStory: React.FC = () => {
  return (
    <section id="story" className="py-20 bg-[#F7F1E5] relative overflow-hidden">
      
      {/* Background Decorative Motifs */}
      <div className="absolute top-0 right-0 w-64 h-64 bg-[#C89B3C]/5 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-80 h-80 bg-[#7A1F1F]/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          
          {/* Left Column: Image & Badge Showcase */}
          <div className="relative group">
            {/* Primary Image */}
            <div className="relative rounded-2xl overflow-hidden shadow-2xl border-4 border-[#C89B3C]/40 aspect-[4/3] z-10 transform group-hover:scale-[1.01] transition-transform duration-500">
              <img
                src="https://images.pexels.com/photos/570031/pexels-photo-570031.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=800&w=1200"
                alt="Heritage Bengali Mansion Architecture"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#2B1B17]/70 via-transparent to-transparent" />
              <div className="absolute bottom-6 left-6 right-6 text-white">
                <span className="text-xs uppercase tracking-widest text-[#C89B3C] font-semibold block mb-1">
                  Historical Ambience
                </span>
                <h4 className="font-heading text-xl sm:text-2xl font-bold">
                  Inspired by Heritage Tripura & Bengal Palaces
                </h4>
              </div>
            </div>

            {/* Overlapping secondary decorative image */}
            <div className="absolute -bottom-8 -right-6 w-1/2 sm:w-5/12 aspect-[4/3] rounded-2xl overflow-hidden shadow-2xl border-4 border-[#7A1F1F] z-20 hidden sm:block transform group-hover:-translate-y-2 transition-transform duration-500">
              <img
                src="https://images.pexels.com/photos/20184682/pexels-photo-20184682.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=400&w=600"
                alt="Kansha Utensils Traditional Setting"
                className="w-full h-full object-cover"
              />
            </div>

            {/* Floating Experience Badge */}
            <div className="absolute -top-6 left-6 z-20 bg-[#7A1F1F] text-[#F7F1E5] px-6 py-4 rounded-2xl border-2 border-[#C89B3C] shadow-xl text-center flex flex-col items-center">
              <span className="font-heading text-3xl font-bold text-[#C89B3C]">100%</span>
              <span className="text-xs uppercase tracking-widest font-semibold mt-1">Authentic Heritage</span>
            </div>
          </div>

          {/* Right Column: Story Text Content */}
          <div className="flex flex-col justify-center sm:pt-4">
            
            <div className="flex items-center gap-2 mb-3">
              <span className="h-0.5 w-10 bg-[#7A1F1F]" />
              <span className="text-xs uppercase tracking-widest font-bold text-[#7A1F1F]">OUR HERITAGE STORY</span>
            </div>

            <h2 className="font-heading text-3xl sm:text-4xl lg:text-5xl font-bold text-[#2B1B17] mb-6 leading-tight">
              Preserving the Lost Culinary Secrets of Bengal
            </h2>

            <p className="font-body text-base sm:text-lg text-[#2B1B17]/80 mb-6 leading-relaxed">
              Born in the heart of <strong className="text-[#7A1F1F]">Agartala, Tripura</strong>, Bangla Bhoj was founded with a single, unwavering mission: to preserve the magnificent culinary heritage of Bengal right here in the capital of Tripura. In this land where Bengali culture runs deep through every street and every household, we have committed ourselves to reviving legendary recipes once guarded by royal family Khansamas (cooks) in the grand Zamindar estates.
            </p>

            <p className="font-body text-base sm:text-lg text-[#2B1B17]/80 mb-8 leading-relaxed">
              From slow-roasting mutton over hand-crafted clay ovens to baking fresh river prawns inside tender green coconuts, every dish we present carries the profound warmth of traditional Bengali family dining. Our restaurant celebrates Agartala's own rich Bengali identity — the songs, the festivals, the rivers, and the extraordinary flavors that unite all Bengalis across Tripura and beyond.
            </p>

            {/* Feature Highlights Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-6 border-t border-[#C89B3C]/40">
              
              <div className="flex gap-4 items-start">
                <div className="p-3 rounded-xl bg-[#7A1F1F]/10 text-[#7A1F1F] shrink-0 border border-[#7A1F1F]/20">
                  <Flame size={24} />
                </div>
                <div>
                  <h4 className="font-heading font-bold text-lg text-[#2B1B17]">Chef's Heritage Lore</h4>
                  <p className="text-sm text-[#2B1B17]/70 mt-1">
                    Heirloom techniques like slow Koshano (braising) and Paturi (banana leaf steaming) passed down through generations.
                  </p>
                </div>
              </div>

              <div className="flex gap-4 items-start">
                <div className="p-3 rounded-xl bg-[#7A1F1F]/10 text-[#7A1F1F] shrink-0 border border-[#7A1F1F]/20">
                  <ShieldCheck size={24} />
                </div>
                <div>
                  <h4 className="font-heading font-bold text-lg text-[#2B1B17]">Pristine Uncompromised Sourcing</h4>
                  <p className="text-sm text-[#2B1B17]/70 mt-1">
                    Authentic Govindabhog rice, first-press golden mustard oil, and daily wild river catches from Tripura's pristine Gumti, Haora & Gomati rivers.
                  </p>
                </div>
              </div>

            </div>

            {/* Traditional Bengali Quote Card */}
            <div className="mt-10 p-6 rounded-2xl bg-[#7A1F1F] text-[#F7F1E5] border border-[#C89B3C] shadow-xl relative overflow-hidden">
              <div className="absolute top-0 right-0 opacity-10 font-bengali text-8xl pointer-events-none select-none">
                ভোজ
              </div>
              <p className="font-bengali text-lg sm:text-xl font-semibold mb-2 leading-relaxed tracking-wide">
                "অতিথি দেবো ভবঃ — পাতে পড়ুক পরম যত্ন আর খাঁটি বাংলার ভালোবাসা।"
              </p>
              <p className="text-xs text-[#C89B3C] uppercase tracking-wider font-semibold">
                — Our Ultimate Zamindari Hospitality Oath
              </p>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
};
