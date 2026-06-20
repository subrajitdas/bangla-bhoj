import React, { useState } from 'react';
import { VISIT_US_INFO } from '../data';
import { MapPin, Phone, Mail, Clock, MessageCircle, Navigation, ExternalLink } from 'lucide-react';

export const VisitUs: React.FC = () => {
  const [mapMode, setMapMode] = useState<'map' | 'directions'>('map');

  const handleWhatsApp = () => {
    const message = encodeURIComponent("Namaskar Bangla Bhoj, Agartala! I would like to inquire about location directions and table availability.");
    window.open(`https://wa.me/${VISIT_US_INFO.whatsapp}?text=${message}`, '_blank');
  };

  const handleOpenGoogleMaps = () => {
    window.open(`https://maps.google.com/?q=${VISIT_US_INFO.mapCoordinates.lat},${VISIT_US_INFO.mapCoordinates.lng}`, '_blank');
  };

  return (
    <section id="visit" className="py-20 bg-[#F7F1E5] text-[#2B1B17] relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#7A1F1F] border border-[#C89B3C]/50 text-[#C89B3C] text-xs uppercase tracking-widest font-bold mb-4">
            <MapPin size={14} />
            <span>LOCATION & CONTACT</span>
          </div>
          <h2 className="font-heading text-3xl sm:text-5xl font-bold mb-4 tracking-tight text-[#2B1B17]">
            Visit Our Heritage Mansion
          </h2>
          <p className="font-body text-base sm:text-lg text-[#2B1B17]/80 font-light">
            Conveniently situated in the heart of Agartala, Tripura — serving the finest authentic Bengali dining to locals, travellers, and visitors from across Northeast India and beyond.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-start">
          
          {/* Left Column: Contact & Opening Hours */}
          <div className="space-y-8">
            
            {/* Address Card */}
            <div className="bg-[#2B1B17] text-[#F7F1E5] p-8 rounded-3xl shadow-xl border-4 border-[#C89B3C]">
              <h3 className="font-heading text-2xl font-bold text-[#C89B3C] mb-6 flex items-center gap-3">
                <MapPin size={24} className="text-[#C89B3C]" />
                <span>Mansion Location</span>
              </h3>
              <p className="text-base text-[#F7F1E5]/90 leading-relaxed mb-6 font-light">
                {VISIT_US_INFO.address}
              </p>
              
              <div className="flex flex-wrap gap-4 pt-6 border-t border-[#C89B3C]/30">
                <button
                  onClick={handleOpenGoogleMaps}
                  className="flex items-center gap-2 px-6 py-2.5 rounded-full bg-[#C89B3C] hover:bg-[#D9B77A] text-[#2B1B17] font-bold text-sm shadow-md transition-all hover:scale-105"
                >
                  <Navigation size={16} />
                  <span>Open in Google Maps</span>
                </button>
                <button
                  onClick={handleWhatsApp}
                  className="flex items-center gap-2 px-6 py-2.5 rounded-full bg-[#25D366] hover:bg-[#25D366]/90 text-white font-bold text-sm shadow-md transition-all hover:scale-105"
                >
                  <MessageCircle size={16} />
                  <span>WhatsApp Concierge</span>
                </button>
              </div>
            </div>

            {/* Opening Hours Card */}
            <div className="bg-[#F7F1E5] text-[#2B1B17] p-8 rounded-3xl shadow-xl border-2 border-[#C89B3C]/50">
              <h3 className="font-heading text-2xl font-bold text-[#7A1F1F] mb-6 flex items-center gap-3">
                <Clock size={24} className="text-[#7A1F1F]" />
                <span>Opening & Feasting Hours</span>
              </h3>
              
              <div className="space-y-4">
                {VISIT_US_INFO.hours.map((h) => (
                  <div key={h.days} className="flex items-center justify-between p-3 rounded-xl bg-[#7A1F1F]/5 border border-[#7A1F1F]/10">
                    <span className="font-bold text-[#2B1B17] text-sm sm:text-base">{h.days}</span>
                    <span className="font-semibold text-[#7A1F1F] text-sm sm:text-base">{h.time}</span>
                  </div>
                ))}
              </div>

              <div className="mt-6 pt-4 border-t border-[#C89B3C]/30 text-xs text-[#2B1B17]/70 italic">
                * We highly recommend reserving in advance during weekend lunches and festive holidays to secure your preferred dining hall.
              </div>
            </div>

            {/* Direct Phone & Email info */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="p-6 rounded-2xl bg-white border border-[#C89B3C]/40 shadow-md flex items-center gap-4">
                <div className="p-3 rounded-full bg-[#7A1F1F] text-[#F7F1E5]">
                  <Phone size={20} />
                </div>
                <div>
                  <span className="text-xs uppercase tracking-wider font-bold text-[#7A1F1F] block">Reservation Desk</span>
                  <a href={`tel:${VISIT_US_INFO.phone.split(' ')[0]}`} className="font-bold text-[#2B1B17] text-sm hover:underline">
                    {VISIT_US_INFO.phone}
                  </a>
                </div>
              </div>

              <div className="p-6 rounded-2xl bg-white border border-[#C89B3C]/40 shadow-md flex items-center gap-4">
                <div className="p-3 rounded-full bg-[#7A1F1F] text-[#F7F1E5]">
                  <Mail size={20} />
                </div>
                <div>
                  <span className="text-xs uppercase tracking-wider font-bold text-[#7A1F1F] block">Official Inquiries</span>
                  <a href={`mailto:${VISIT_US_INFO.email}`} className="font-bold text-[#2B1B17] text-sm hover:underline">
                    {VISIT_US_INFO.email}
                  </a>
                </div>
              </div>
            </div>

          </div>

          {/* Right Column: Interactive Simulated Map & Directions */}
          <div className="bg-[#2B1B17] text-[#F7F1E5] rounded-3xl overflow-hidden shadow-2xl border-4 border-[#C89B3C]">
            
            {/* Map Header Tabs */}
            <div className="flex items-center justify-between p-6 border-b border-[#C89B3C]/40 bg-[#7A1F1F]">
              <span className="font-heading text-xl font-bold text-[#C89B3C]">
                Interactive Map & Guide
              </span>
              <div className="flex gap-2">
                <button
                  onClick={() => setMapMode('map')}
                  className={`px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider transition-all ${
                    mapMode === 'map' ? 'bg-[#F7F1E5] text-[#7A1F1F] shadow-md' : 'text-[#F7F1E5] hover:bg-[#F7F1E5]/20'
                  }`}
                >
                  Virtual Map
                </button>
                <button
                  onClick={() => setMapMode('directions')}
                  className={`px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider transition-all ${
                    mapMode === 'directions' ? 'bg-[#F7F1E5] text-[#7A1F1F] shadow-md' : 'text-[#F7F1E5] hover:bg-[#F7F1E5]/20'
                  }`}
                >
                  Directions Guide
                </button>
              </div>
            </div>

            {/* Tab Content */}
            <div className="p-1 sm:p-2">
              {mapMode === 'map' ? (
                <div className="relative h-[480px] w-full bg-[#2B1B17] overflow-hidden rounded-2xl group">
                  <img
                    src="https://images.pexels.com/photos/31836726/pexels-photo-31836726.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200"
                    alt="Agartala City Heritage Map View"
                    className="w-full h-full object-cover filter brightness-[0.75] contrast-[1.1] transition-transform duration-700 group-hover:scale-105"
                  />
                  
                  {/* Custom Map Overlays */}
                  <div className="absolute inset-0 bg-[#7A1F1F]/20 pointer-events-none" />
                  
                  {/* Pin Indicator */}
                  <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 z-10 text-center flex flex-col items-center">
                    <div className="w-16 h-16 rounded-full bg-[#7A1F1F] text-[#C89B3C] border-2 border-[#C89B3C] flex items-center justify-center shadow-2xl animate-bounce">
                      <MapPin size={32} />
                    </div>
                    <div className="mt-2 px-4 py-1.5 rounded-xl bg-[#2B1B17]/95 border border-[#C89B3C] shadow-2xl backdrop-blur-md">
                      <h4 className="font-heading font-bold text-sm text-[#F7F1E5]">Bangla Bhoj Heritage Restaurant</h4>
                      <p className="text-xs text-[#C89B3C]">Battala Chowmuhani, Agartala, Tripura</p>
                    </div>
                  </div>

                  {/* Open Maps Floating Button */}
                  <div className="absolute bottom-6 left-6 right-6 flex justify-center z-20">
                    <button
                      onClick={handleOpenGoogleMaps}
                      className="flex items-center gap-2 px-8 py-3.5 rounded-full bg-[#C89B3C] hover:bg-[#D9B77A] text-[#2B1B17] font-bold text-sm shadow-2xl transition-transform hover:scale-105"
                    >
                      <ExternalLink size={18} />
                      <span>Launch Full Google Maps Experience</span>
                    </button>
                  </div>
                </div>
              ) : (
                <div className="p-6 sm:p-10 space-y-6 bg-[#2B1B17] text-[#F7F1E5] min-h-[480px]">
                  <div>
                    <h4 className="font-heading text-xl font-bold text-[#C89B3C] mb-2">🚗 Arriving by Car / Auto / Cab</h4>
                    <p className="text-sm text-[#F7F1E5]/85 leading-relaxed">
                      Head towards Battala Chowmuhani on H.G.B. Road, one of Agartala's most recognisable landmarks. Bangla Bhoj is prominently signposted nearby. Ample parking space is available for all guests.
                    </p>
                  </div>

                  <div className="border-t border-[#C89B3C]/20 pt-6">
                    <h4 className="font-heading text-xl font-bold text-[#C89B3C] mb-2">✈️ Traveling from MBB Airport</h4>
                    <p className="text-sm text-[#F7F1E5]/85 leading-relaxed">
                      Maharaja Bir Bikram Airport (Agartala) is just 12–15 km away. Pre-book a city cab or OLA/Rapido ride directly to Battala Chowmuhani — a short and easy 20–25 minute journey into the city centre.
                    </p>
                  </div>

                  <div className="border-t border-[#C89B3C]/20 pt-6">
                    <h4 className="font-heading text-xl font-bold text-[#C89B3C] mb-2">🚂 From Agartala Railway Station</h4>
                    <p className="text-sm text-[#F7F1E5]/85 leading-relaxed">
                      Agartala Railway Station is approximately 3 km from Bangla Bhoj. Auto-rickshaws and city cabs are readily available outside the station for a quick and comfortable ride to our restaurant.
                    </p>
                  </div>

                  <div className="border-t border-[#C89B3C]/20 pt-6 flex justify-end">
                    <button
                      onClick={handleWhatsApp}
                      className="flex items-center gap-2 px-6 py-3 rounded-full bg-[#25D366] text-white font-bold text-sm shadow-md hover:scale-105 transition-all"
                    >
                      <MessageCircle size={16} />
                      <span>Ask Concierge for Live Navigation</span>
                    </button>
                  </div>
                </div>
              )}
            </div>

          </div>

        </div>

      </div>
    </section>
  );
};
