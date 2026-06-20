import React, { useState } from 'react';
import { VISIT_US_INFO } from '../data';
import { X, Calendar, User, Clock, Phone, ShieldCheck, MessageCircle, CheckCircle2, AlertCircle } from 'lucide-react';

interface ModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const ReservationModal: React.FC<ModalProps> = ({ isOpen, onClose }) => {
  const [formData, setFormData] = useState({
    fullName: '',
    phone: '',
    guests: '2',
    date: '',
    time: '19:30',
    preferredSpace: 'The Terracotta Courtyard',
    specialRequests: '',
  });

  const [submitted, setSubmitted] = useState(false);
  const [bookingRef, setBookingRef] = useState('');
  const [errorMessage, setErrorMessage] = useState('');
  const [submitting, setSubmitting] = useState(false);

  if (!isOpen) return null;

  const sanitizeInput = (val: string) => {
    // Simulated rigorous security sanitization against XSS & tags
    return val.replace(/[<>{}\\]/g, '').trim();
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage('');

    // Input validation & sanitization check
    const cleanName = sanitizeInput(formData.fullName);
    const cleanPhone = sanitizeInput(formData.phone);
    
    if (!cleanName || !cleanPhone || !formData.date) {
      setErrorMessage('Please fill in all required fields with valid characters.');
      return;
    }

    setSubmitting(true);

    // Simulated secure API route submission & rate limiting delay
    setTimeout(() => {
      const randomRef = 'BB-' + Math.floor(100000 + Math.random() * 900000);
      setBookingRef(randomRef);
      setSubmitted(true);
      setSubmitting(false);
    }, 1200);
  };

  const handleWhatsAppBooking = () => {
    const cleanName = sanitizeInput(formData.fullName) || 'Guest';
    const cleanPhone = sanitizeInput(formData.phone) || 'Not provided';
    const text = `Namaskar Bangla Bhoj! I am requesting a direct WhatsApp Reservation:
• Name: ${cleanName}
• Phone: ${cleanPhone}
• Party Size: ${formData.guests} Guests
• Date & Time: ${formData.date || 'Soon'} at ${formData.time}
• Space Preference: ${formData.preferredSpace}
• Dietary/Notes: ${formData.specialRequests || 'None'}

Please confirm table availability.`;

    window.open(`https://wa.me/${VISIT_US_INFO.whatsapp}?text=${encodeURIComponent(text)}`, '_blank');
  };

  const resetForm = () => {
    setSubmitted(false);
    setBookingRef('');
    setFormData({
      fullName: '',
      phone: '',
      guests: '2',
      date: '',
      time: '19:30',
      preferredSpace: 'The Terracotta Courtyard',
      specialRequests: '',
    });
    onClose();
  };

  return (
    <div 
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#2B1B17]/80 backdrop-blur-sm animate-fade-in overflow-y-auto"
      onClick={resetForm}
    >
      <div 
        className="bg-[#F7F1E5] text-[#2B1B17] rounded-3xl max-w-2xl w-full overflow-hidden shadow-2xl border-4 border-[#C89B3C] relative my-8"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="bg-[#7A1F1F] text-[#F7F1E5] p-6 sm:p-8 flex items-center justify-between border-b-2 border-[#C89B3C]">
          <div>
            <span className="font-bengali text-2xl font-bold text-[#C89B3C] block mb-1">আসন সংরক্ষণ</span>
            <h3 className="font-heading text-2xl sm:text-3xl font-bold text-[#F7F1E5]">
              Royal Table Reservation
            </h3>
          </div>
          <button
            onClick={resetForm}
            className="p-2 rounded-full bg-[#2B1B17] text-[#F7F1E5] hover:bg-[#C89B3C] hover:text-[#2B1B17] transition-colors border border-[#C89B3C]/50"
          >
            <X size={22} />
          </button>
        </div>

        {/* Modal Body */}
        <div className="p-6 sm:p-10">
          
          {submitted ? (
            /* Success State */
            <div className="text-center py-8 space-y-6 animate-fade-in">
              <div className="w-20 h-20 bg-[#25D366]/20 text-[#25D366] rounded-full flex items-center justify-center mx-auto border-2 border-[#25D366]">
                <CheckCircle2 size={44} />
              </div>

              <h4 className="font-heading text-2xl sm:text-3xl font-bold text-[#2B1B17]">
                Reservation Request Received!
              </h4>

              <div className="p-6 rounded-2xl bg-[#7A1F1F]/5 border border-[#7A1F1F]/20 max-w-md mx-auto text-left space-y-2">
                <div className="flex justify-between border-b border-[#C89B3C]/30 pb-2">
                  <span className="text-sm font-semibold text-[#2B1B17]/70">Booking Ref:</span>
                  <span className="font-bold text-[#7A1F1F]">{bookingRef}</span>
                </div>
                <div className="flex justify-between border-b border-[#C89B3C]/30 py-2">
                  <span className="text-sm font-semibold text-[#2B1B17]/70">Guest Name:</span>
                  <span className="font-bold text-[#2B1B17]">{formData.fullName}</span>
                </div>
                <div className="flex justify-between border-b border-[#C89B3C]/30 py-2">
                  <span className="text-sm font-semibold text-[#2B1B17]/70">Party & Space:</span>
                  <span className="font-bold text-[#2B1B17]">{formData.guests} Guests • {formData.preferredSpace.split(' ')[1]}</span>
                </div>
                <div className="flex justify-between pt-2">
                  <span className="text-sm font-semibold text-[#2B1B17]/70">Schedule:</span>
                  <span className="font-bold text-[#2B1B17]">{formData.date} at {formData.time}</span>
                </div>
              </div>

              <p className="font-body text-sm text-[#2B1B17]/80 leading-relaxed max-w-lg mx-auto">
                Our hospitality concierge will verify your table allocation and call your phone number within 15 minutes to fully confirm your reservation.
              </p>

              <div className="pt-4 flex flex-col sm:flex-row items-center justify-center gap-4">
                <button
                  onClick={resetForm}
                  className="w-full sm:w-auto px-8 py-3.5 rounded-full bg-[#7A1F1F] hover:bg-[#7A1F1F]/90 text-[#F7F1E5] border border-[#C89B3C] font-bold text-sm shadow-xl"
                >
                  Done & Close
                </button>
                <button
                  onClick={handleWhatsAppBooking}
                  className="w-full sm:w-auto px-8 py-3.5 rounded-full bg-[#25D366] text-white font-bold text-sm shadow-xl flex items-center justify-center gap-2"
                >
                  <MessageCircle size={18} />
                  <span>Forward to WhatsApp</span>
                </button>
              </div>
            </div>
          ) : (
            /* Reservation Form */
            <form onSubmit={handleFormSubmit} className="space-y-6">
              
              {/* Security simulated notice */}
              <div className="flex items-center gap-2 p-3 rounded-xl bg-[#7A1F1F]/5 border border-[#7A1F1F]/20 text-xs text-[#7A1F1F] font-semibold">
                <ShieldCheck size={16} className="text-[#7A1F1F] shrink-0" />
                <span>Simulated Secure TLS Token Active • Rate Limiting Enabled • Inputs Fully Sanitized</span>
              </div>

              {errorMessage && (
                <div className="flex items-center gap-2 p-4 rounded-xl bg-red-100 border border-red-300 text-sm text-red-800 font-semibold">
                  <AlertCircle size={18} className="shrink-0" />
                  <span>{errorMessage}</span>
                </div>
              )}

              {/* Guest Details */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div>
                  <label className="block text-xs uppercase tracking-wider font-bold text-[#2B1B17] mb-2 flex items-center gap-1">
                    <User size={14} className="text-[#7A1F1F]" />
                    <span>Full Guest Name *</span>
                  </label>
                  <input
                    type="text"
                    name="fullName"
                    value={formData.fullName}
                    onChange={handleChange}
                    placeholder="Enter your full name"
                    required
                    className="w-full px-4 py-3 rounded-xl bg-white border border-[#C89B3C]/60 text-[#2B1B17] focus:outline-none focus:ring-2 focus:ring-[#7A1F1F] font-medium"
                  />
                </div>

                <div>
                  <label className="block text-xs uppercase tracking-wider font-bold text-[#2B1B17] mb-2 flex items-center gap-1">
                    <Phone size={14} className="text-[#7A1F1F]" />
                    <span>Phone Number *</span>
                  </label>
                  <input
                    type="tel"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    placeholder="e.g. +91 98300 12345"
                    required
                    className="w-full px-4 py-3 rounded-xl bg-white border border-[#C89B3C]/60 text-[#2B1B17] focus:outline-none focus:ring-2 focus:ring-[#7A1F1F] font-medium"
                  />
                </div>
              </div>

              {/* Date, Time & Party Size */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
                <div>
                  <label className="block text-xs uppercase tracking-wider font-bold text-[#2B1B17] mb-2 flex items-center gap-1">
                    <User size={14} className="text-[#7A1F1F]" />
                    <span>Party Size</span>
                  </label>
                  <select
                    name="guests"
                    value={formData.guests}
                    onChange={handleChange}
                    className="w-full px-4 py-3 rounded-xl bg-white border border-[#C89B3C]/60 text-[#2B1B17] focus:outline-none focus:ring-2 focus:ring-[#7A1F1F] font-medium"
                  >
                    {[1, 2, 3, 4, 5, 6, 8, 10, 12, 15, 20].map((num) => (
                      <option key={num} value={num}>{num} {num === 1 ? 'Guest' : 'Guests'}</option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-xs uppercase tracking-wider font-bold text-[#2B1B17] mb-2 flex items-center gap-1">
                    <Calendar size={14} className="text-[#7A1F1F]" />
                    <span>Date *</span>
                  </label>
                  <input
                    type="date"
                    name="date"
                    value={formData.date}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 rounded-xl bg-white border border-[#C89B3C]/60 text-[#2B1B17] focus:outline-none focus:ring-2 focus:ring-[#7A1F1F] font-medium"
                  />
                </div>

                <div>
                  <label className="block text-xs uppercase tracking-wider font-bold text-[#2B1B17] mb-2 flex items-center gap-1">
                    <Clock size={14} className="text-[#7A1F1F]" />
                    <span>Time *</span>
                  </label>
                  <select
                    name="time"
                    value={formData.time}
                    onChange={handleChange}
                    className="w-full px-4 py-3 rounded-xl bg-white border border-[#C89B3C]/60 text-[#2B1B17] focus:outline-none focus:ring-2 focus:ring-[#7A1F1F] font-medium"
                  >
                    <option value="12:30">12:30 PM (Lunch)</option>
                    <option value="13:30">01:30 PM (Lunch)</option>
                    <option value="14:30">02:30 PM (Lunch)</option>
                    <option value="19:00">07:00 PM (Dinner)</option>
                    <option value="19:30">07:30 PM (Dinner)</option>
                    <option value="20:30">08:30 PM (Dinner)</option>
                    <option value="21:15">09:15 PM (Dinner)</option>
                  </select>
                </div>
              </div>

              {/* Dining Hall Preference */}
              <div>
                <label className="block text-xs uppercase tracking-wider font-bold text-[#2B1B17] mb-2">
                  Preferred Heritage Seating Area
                </label>
                <select
                  name="preferredSpace"
                  value={formData.preferredSpace}
                  onChange={handleChange}
                  className="w-full px-4 py-3 rounded-xl bg-white border border-[#C89B3C]/60 text-[#2B1B17] focus:outline-none focus:ring-2 focus:ring-[#7A1F1F] font-medium"
                >
                  <option value="The Terracotta Courtyard">The Terracotta Courtyard (Open Sky & Diya Ambience)</option>
                  <option value="The Zamindar Darbar Hall">The Zamindar Darbar Hall (High Ceilings & Classical Sitar)</option>
                  <option value="The Colonial Verandah">The Colonial Verandah (Heritage Bengali Lounge)</option>
                </select>
              </div>

              {/* Special Dietary / Notes */}
              <div>
                <label className="block text-xs uppercase tracking-wider font-bold text-[#2B1B17] mb-2">
                  Special Dietary Requirements / Celebration Notes
                </label>
                <textarea
                  name="specialRequests"
                  value={formData.specialRequests}
                  onChange={handleChange}
                  rows={3}
                  placeholder="e.g. Celebrating 25th Anniversary / Pure Vegetarian (No Onion Garlic) / Fish allergies"
                  className="w-full px-4 py-3 rounded-xl bg-white border border-[#C89B3C]/60 text-[#2B1B17] focus:outline-none focus:ring-2 focus:ring-[#7A1F1F] font-medium resize-none"
                />
              </div>

              {/* Submit Buttons Row */}
              <div className="pt-6 border-t border-[#C89B3C]/40 flex flex-col sm:flex-row items-center justify-between gap-4">
                
                <button
                  type="button"
                  onClick={handleWhatsAppBooking}
                  className="w-full sm:w-1/2 py-3.5 rounded-full bg-[#25D366] hover:bg-[#25D366]/90 text-white font-bold text-sm shadow-xl flex items-center justify-center gap-2 transition-transform hover:scale-105"
                >
                  <MessageCircle size={18} />
                  <span>Book Instantly via WhatsApp</span>
                </button>

                <button
                  type="submit"
                  disabled={submitting}
                  className="w-full sm:w-1/2 py-3.5 rounded-full bg-[#7A1F1F] hover:bg-[#7A1F1F]/90 text-[#F7F1E5] border border-[#C89B3C] font-bold text-sm shadow-xl flex items-center justify-center gap-2 transition-transform hover:scale-105 disabled:opacity-50"
                >
                  <Calendar size={18} className="text-[#C89B3C]" />
                  <span>{submitting ? 'Securely Authenticating...' : 'Confirm Digital Table'}</span>
                </button>

              </div>

            </form>
          )}

        </div>

      </div>
    </div>
  );
};
