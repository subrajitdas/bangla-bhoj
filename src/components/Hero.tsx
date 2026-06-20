import React from 'react';
import { Utensils, Calendar, Sparkles } from 'lucide-react';

interface HeroProps {
  onOpenReservation: () => void;
}

export const Hero: React.FC<HeroProps> = ({ onOpenReservation }) => {
  return (
    <section className="relative min-h-[92vh] flex items-center justify-center overflow-hidden bg-[#2B1B17]">
      {/* Background with Cinematic Feast Scene and Slow Parallax Simulation */}
      <div 
        className="absolute inset-0 z-0 bg-cover bg-center bg-no-repeat transition-transform duration-1000 ease-out transform scale-105 hover:scale-100"
        style={{
          backgroundImage: 'url("https://images.pexels.com/photos/32083366/pexels-photo-32083366.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=1080&w=1920")',
        }}
      >
        {/* Warm Cinematic Lighting Overlay */}
        <div className="absolute inset-0 bg-gradient-to-r from-[#2B1B17]/95 via-[#2B1B17]/85 to-[#2B1B17]/70 backdrop-brightness-90" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#2B1B17] via-transparent to-[#2B1B17]/60" />
      </div>

      {/* Floating Spice Particles & Terracotta Patterns Animation */}
      <div className="absolute inset-0 pointer-events-none z-10 overflow-hidden">
        {/* Floating Spice Particle 1 */}
        <div className="absolute top-1/4 left-1/10 w-3 h-3 rounded-full bg-[#C89B3C] animate-float-1 blur-[1px]" />
        {/* Floating Spice Particle 2 */}
        <div className="absolute top-1/3 right-1/5 w-4 h-4 rounded-full bg-[#B85C38] animate-float-2 blur-[1px]" />
        {/* Floating Spice Particle 3 */}
        <div className="absolute bottom-1/3 left-1/5 w-2 h-2 rounded-full bg-[#D9B77A] animate-float-3" />
        {/* Floating Spice Particle 4 */}
        <div className="absolute bottom-1/4 right-1/4 w-3.5 h-3.5 rounded-full bg-[#C89B3C] animate-float-1 blur-[1px]" />
        {/* Warm light bloom */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-[#7A1F1F]/20 rounded-full blur-[120px] pointer-events-none animate-pulse-warm" />
      </div>

      {/* Hero Content */}
      <div className="relative z-20 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center pt-24 pb-16">
        
        {/* Decorative Bengali Accent Badge */}
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#7A1F1F]/80 border border-[#C89B3C]/60 text-[#C89B3C] mb-6 backdrop-blur-sm shadow-lg animate-float-slow">
          <Sparkles size={16} className="text-[#C89B3C]" />
          <span className="font-bengali text-sm sm:text-base font-semibold tracking-wide">
            স্বাদ, ঐতিহ্য ও আভিজাত্যের রাজকীয় মেলবন্ধন
          </span>
        </div>

        {/* Headline */}
        <h1 className="font-heading text-4xl sm:text-6xl lg:text-7xl font-bold tracking-tight text-[#F7F1E5] mb-6 drop-shadow-lg leading-[1.15]">
          A Royal Journey Through <br className="hidden sm:inline" />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#C89B3C] via-[#D9B77A] to-[#C89B3C]">
            Bengali Cuisine
          </span>
        </h1>

        {/* Subheadline */}
        <p className="font-body text-lg sm:text-xl md:text-2xl text-[#F7F1E5]/90 max-w-3xl mx-auto mb-10 font-light leading-relaxed drop-shadow-md">
          Authentic Bengali flavors crafted with tradition, served with warmth.
        </p>

        {/* CTAs */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 sm:gap-6">
          <a
            href="#menu"
            className="w-full sm:w-auto flex items-center justify-center gap-2 px-8 py-4 rounded-full bg-[#C89B3C] hover:bg-[#D9B77A] text-[#2B1B17] font-semibold text-base shadow-xl hover:shadow-[#C89B3C]/20 transition-all hover:scale-105 duration-200"
          >
            <Utensils size={20} className="text-[#2B1B17]" />
            <span>Explore Menu</span>
          </a>

          <button
            onClick={onOpenReservation}
            className="w-full sm:w-auto flex items-center justify-center gap-2 px-8 py-4 rounded-full bg-[#7A1F1F] hover:bg-[#7A1F1F]/90 text-[#F7F1E5] border-2 border-[#C89B3C] font-semibold text-base shadow-xl hover:shadow-[#7A1F1F]/40 transition-all hover:scale-105 duration-200"
          >
            <Calendar size={20} className="text-[#C89B3C]" />
            <span>Reserve a Table</span>
          </button>
        </div>

        {/* Features banner below CTA */}
        <div className="mt-16 grid grid-cols-1 sm:grid-cols-3 gap-6 border-t border-[#C89B3C]/20 pt-10 text-left max-w-4xl mx-auto">
          <div className="flex flex-col items-center sm:items-start text-center sm:text-left">
            <span className="font-heading text-xl font-bold text-[#C89B3C]">Agartala's Heritage Jewel</span>
            <span className="text-xs sm:text-sm text-[#F7F1E5]/80 mt-1">Agartala's finest Bengali dining inspired by Tripura & Bengal's royal heritage.</span>
          </div>
          <div className="flex flex-col items-center sm:items-start text-center sm:text-left">
            <span className="font-heading text-xl font-bold text-[#C89B3C]">Pristine River Catch</span>
            <span className="text-xs sm:text-sm text-[#F7F1E5]/80 mt-1">Daily fresh Ilish, Bhetki & Jumbo Chingri from Tripura's pure rivers.</span>
          </div>
          <div className="flex flex-col items-center sm:items-start text-center sm:text-left">
            <span className="font-heading text-xl font-bold text-[#C89B3C]">Heirloom Recipes</span>
            <span className="text-xs sm:text-sm text-[#F7F1E5]/80 mt-1">Passed down through generations of royal Khansamas.</span>
          </div>
        </div>

      </div>

      {/* Terracotta bottom pattern separator */}
      <div className="absolute bottom-0 left-0 right-0 h-4 bg-[#7A1F1F] border-t border-[#C89B3C] flex items-center justify-around overflow-hidden opacity-90 z-20">
        {[...Array(24)].map((_, i) => (
          <div key={i} className="w-2 h-2 rotate-45 bg-[#C89B3C] inline-block mx-2" />
        ))}
      </div>
    </section>
  );
};
