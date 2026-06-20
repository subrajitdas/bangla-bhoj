import React, { useState, useEffect } from 'react';
import { Menu, X, Calendar, MessageCircle } from 'lucide-react';
import { VISIT_US_INFO } from '../data';

interface NavbarProps {
  onOpenReservation: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({ onOpenReservation }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 40) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleWhatsApp = () => {
    const message = encodeURIComponent("Namaskar Bangla Bhoj, Agartala! I would like to inquire about table reservations for a family dining experience.");
    window.open(`https://wa.me/${VISIT_US_INFO.whatsapp}?text=${message}`, '_blank');
  };

  const navLinks = [
    { name: 'Our Story', href: '#story' },
    { name: 'Signature Dishes', href: '#signatures' },
    { name: 'Heritage Menu', href: '#menu' },
    { name: 'Fish Market Nav', href: '#fish-market' },
    { name: 'Thali Journey', href: '#thali' },
    { name: 'Festive & Events', href: '#events' },
    { name: 'Visit Us', href: '#visit' },
  ];

  return (
    <header className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
      isScrolled ? 'bg-[#2B1B17]/95 backdrop-blur-md shadow-xl py-3 border-b border-[#C89B3C]/20 text-[#F7F1E5]' : 'bg-gradient-to-b from-[#2B1B17]/90 via-[#2B1B17]/60 to-transparent py-5 text-[#F7F1E5]'
    }`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
        
        {/* Brand Logo */}
        <a href="#" className="flex flex-col items-start group">
          <div className="flex items-center gap-2">
            <span className="font-heading text-2xl sm:text-3xl font-bold tracking-wider text-[#C89B3C] group-hover:text-[#D9B77A] transition-colors">
              BANGLA BHOJ
            </span>
            <span className="text-xs font-semibold px-2 py-0.5 rounded-full bg-[#7A1F1F] text-[#F7F1E5] border border-[#C89B3C]/40 hidden sm:inline-block">
              HERITAGE
            </span>
          </div>
          <span className="font-bengali text-sm sm:text-base text-[#F7F1E5]/90 tracking-widest mt-[-2px]">
            বাংলা ভোজ • আগরতলা, ত্রিপুরা
          </span>
        </a>

        {/* Desktop Navigation Links */}
        <nav className="hidden lg:flex items-center gap-6">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              className="text-sm font-medium text-[#F7F1E5]/90 hover:text-[#C89B3C] transition-colors relative py-1 after:absolute after:bottom-0 after:left-0 after:w-0 after:h-0.5 after:bg-[#C89B3C] hover:after:w-full after:transition-all"
            >
              {link.name}
            </a>
          ))}
        </nav>

        {/* Action Buttons */}
        <div className="hidden md:flex items-center gap-3">
          <button
            onClick={handleWhatsApp}
            className="flex items-center gap-2 px-4 py-2 rounded-full bg-[#25D366]/90 hover:bg-[#25D366] text-white text-sm font-semibold shadow-lg hover:shadow-xl transition-all hover:scale-105"
            title="Instant WhatsApp Booking"
          >
            <MessageCircle size={18} />
            <span>WhatsApp Table</span>
          </button>

          <button
            onClick={onOpenReservation}
            className="flex items-center gap-2 px-5 py-2 rounded-full bg-[#7A1F1F] hover:bg-[#7A1F1F]/90 text-[#F7F1E5] border border-[#C89B3C] text-sm font-semibold shadow-xl hover:shadow-[#7A1F1F]/30 transition-all hover:scale-105"
          >
            <Calendar size={18} className="text-[#C89B3C]" />
            <span>Reserve Table</span>
          </button>
        </div>

        {/* Mobile Menu Toggle Button */}
        <div className="lg:hidden flex items-center gap-2">
          <button
            onClick={onOpenReservation}
            className="md:hidden flex items-center gap-1 px-3 py-1.5 rounded-full bg-[#7A1F1F] text-[#F7F1E5] border border-[#C89B3C] text-xs font-semibold"
          >
            <Calendar size={14} />
            <span>Reserve</span>
          </button>
          
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="p-2 rounded-lg text-[#F7F1E5] hover:text-[#C89B3C] hover:bg-[#7A1F1F]/20 transition-colors"
          >
            {mobileMenuOpen ? <X size={26} /> : <Menu size={26} />}
          </button>
        </div>

      </div>

      {/* Mobile Menu Drawer */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-[#2B1B17] border-t border-[#C89B3C]/20 px-4 pt-4 pb-6 space-y-3 shadow-2xl animate-fade-in">
          <nav className="flex flex-col space-y-2">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className="px-3 py-2 rounded-lg text-base font-medium text-[#F7F1E5] hover:bg-[#7A1F1F]/40 hover:text-[#C89B3C] transition-colors"
              >
                {link.name}
              </a>
            ))}
          </nav>
          
          <div className="pt-4 border-t border-[#C89B3C]/20 flex flex-col gap-3">
            <button
              onClick={() => { setMobileMenuOpen(false); handleWhatsApp(); }}
              className="flex items-center justify-center gap-2 w-full py-2.5 rounded-full bg-[#25D366] text-white font-semibold text-sm shadow-md"
            >
              <MessageCircle size={18} />
              <span>Instant WhatsApp Reservation</span>
            </button>

            <button
              onClick={() => { setMobileMenuOpen(false); onOpenReservation(); }}
              className="flex items-center justify-center gap-2 w-full py-2.5 rounded-full bg-[#7A1F1F] text-[#F7F1E5] border border-[#C89B3C] font-semibold text-sm shadow-md"
            >
              <Calendar size={18} className="text-[#C89B3C]" />
              <span>Secure Digital Reservation</span>
            </button>
          </div>
        </div>
      )}
    </header>
  );
};
