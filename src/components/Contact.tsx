import React, { useState } from "react";
import { 
  Phone, 
  Mail, 
  MapPin, 
  Clock, 
  MessageSquare, 
  Send, 
  MessageCircle, 
  Instagram, 
  Facebook, 
  Sparkles 
} from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

export default function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    email: "",
    message: ""
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitSuccess, setSubmitSuccess] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    // Simulate API Submission
    setTimeout(() => {
      setIsSubmitting(false);
      setSubmitSuccess(true);
      setFormData({ name: "", phone: "", email: "", message: "" });
      
      // Reset success message after 5 seconds
      setTimeout(() => setSubmitSuccess(false), 5000);
    }, 1500);
  };

  const handleWhatsAppChat = () => {
    window.open("https://wa.me/2348000000000?text=Hello%20Queens%20Hair%20place!%20I%20would%20like%20to%20schedule%20a%20glueless%20wig%20fitting.", "_blank");
  };

  return (
    <section 
      id="contact" 
      className="py-24 relative bg-white border-t border-black/5 overflow-hidden animate-none"
    >
      {/* Background glowing blob */}
      <div className="absolute bottom-0 left-1/3 w-[450px] h-[450px] bg-brand-purple/5 rounded-full blur-[130px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 animate-none">
        
        {/* Section Heading */}
        <div className="text-center space-y-4 mb-16 max-w-2xl mx-auto">
          <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-brand-pink/10 border border-brand-pink/20 text-xs text-brand-pink font-semibold uppercase tracking-wider animate-none">
            <Clock className="w-3.5 h-3.5 text-brand-pink" />
            Concierge & Bookings
          </span>
          <h2 className="text-3xl sm:text-5xl font-serif font-bold text-[#1C1C1C]">
            Connect With Queens Hair Place
          </h2>
          <p className="text-sm text-[#1C1C1C]/65 font-light leading-relaxed">
            Have custom color requests? Need help measuring your head size? Reach out or book an appointment at our Lekki showroom.
          </p>
        </div>

        {/* 2-Column Grid: Form & Showroom Specs */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-stretch text-left">
          
          {/* Column 1: Glass Contact Form (Span 7) */}
          <div className="lg:col-span-7 flex flex-col justify-between">
            <div className="p-8 sm:p-10 rounded-[32px] bg-white border border-black/5 relative overflow-hidden flex-1 shadow-md text-left">
              
              {/* Shimmer light streak */}
              <div className="absolute top-0 right-0 w-32 h-32 bg-brand-pink/5 rounded-full blur-2xl" />

              <h3 className="text-xl sm:text-2xl font-serif font-bold text-[#1C1C1C] mb-6 text-left">
                Send Concierge Message
              </h3>

              <form onSubmit={handleSubmit} className="space-y-6">
                
                {/* Name field */}
                <div className="space-y-2 text-left">
                  <label htmlFor="name" className="text-xs font-semibold text-[#1C1C1C]/60 uppercase tracking-widest block text-left">Your Name</label>
                  <input
                    id="name"
                    type="text"
                    required
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    placeholder="e.g. Chioma Adebayo"
                    className="w-full bg-[#F8F8F8] border border-black/10 rounded-2xl px-4 py-3.5 text-sm text-[#1C1C1C] placeholder-[#1C1C1C]/40 focus:outline-none focus:border-brand-purple/50 focus:bg-white transition-all"
                  />
                </div>

                {/* Grid row: Phone & Email */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 text-left">
                  {/* Phone field */}
                  <div className="space-y-2 text-left">
                    <label htmlFor="phone" className="text-xs font-semibold text-[#1C1C1C]/60 uppercase tracking-widest block text-left">Phone Number</label>
                    <input
                      id="phone"
                      type="tel"
                      required
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      placeholder="e.g. +234 803 123 4567"
                      className="w-full bg-[#F8F8F8] border border-black/10 rounded-2xl px-4 py-3.5 text-sm text-[#1C1C1C] placeholder-[#1C1C1C]/40 focus:outline-none focus:border-brand-purple/50 focus:bg-white transition-all"
                    />
                  </div>

                  {/* Email field */}
                  <div className="space-y-2 text-left">
                    <label htmlFor="email" className="text-xs font-semibold text-[#1C1C1C]/60 uppercase tracking-widest block text-left">Email Address</label>
                    <input
                      id="email"
                      type="email"
                      required
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      placeholder="e.g. chioma@example.com"
                      className="w-full bg-[#F8F8F8] border border-black/10 rounded-2xl px-4 py-3.5 text-sm text-[#1C1C1C] placeholder-[#1C1C1C]/40 focus:outline-none focus:border-brand-purple/50 focus:bg-white transition-all"
                    />
                  </div>
                </div>

                {/* Message field */}
                <div className="space-y-2 text-left">
                  <label htmlFor="message" className="text-xs font-semibold text-[#1C1C1C]/60 uppercase tracking-widest block text-left">How can we style you?</label>
                  <textarea
                    id="message"
                    required
                    rows={4}
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    placeholder="Describe your desired wig, custom length, or delivery questions..."
                    className="w-full bg-[#F8F8F8] border border-black/10 rounded-2xl px-4 py-3.5 text-sm text-[#1C1C1C] placeholder-[#1C1C1C]/40 focus:outline-none focus:border-brand-purple/50 focus:bg-white transition-all resize-none"
                  />
                </div>

                {/* Submit button */}
                <div className="pt-2 text-left">
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full sm:w-auto px-8 py-4 rounded-2xl bg-gradient-to-r from-brand-purple to-brand-pink hover:opacity-95 text-white font-semibold text-sm shadow-[0_5px_20px_rgba(106,13,173,0.25)] flex items-center justify-center gap-2 transform hover:scale-[1.02] transition-all cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    {isSubmitting ? (
                      <>
                        <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                        Submitting...
                      </>
                    ) : (
                      <>
                        <Send className="w-4 h-4 text-white animate-none" />
                        Send Concierge Message
                      </>
                    )}
                  </button>
                </div>

              </form>

              {/* Submission Status Message */}
              <AnimatePresence>
                {submitSuccess && (
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 10 }}
                    className="absolute inset-x-0 bottom-6 mx-6 p-4 rounded-xl bg-green-500/10 border border-green-500/20 text-center text-xs text-green-600 font-bold"
                  >
                    ✨ Darling, your inquiry has been successfully received by our concierge. We will contact you within 2 hours!
                  </motion.div>
                )}
              </AnimatePresence>

            </div>
          </div>

          {/* Column 2: Showroom specs & Mock Map (Span 5) */}
          <div className="lg:col-span-5 flex flex-col justify-between gap-6">
            
            {/* Showroom visual details */}
            <div className="p-8 rounded-[32px] bg-white border border-black/5 space-y-6 flex-1 shadow-md text-left">
              <h3 className="text-xl font-serif font-bold text-[#1C1C1C] text-left">
                Lagos Flagship Showroom
              </h3>

              <div className="space-y-4 text-sm text-left">
                {/* Location item */}
                <div className="flex gap-3 items-start text-[#1C1C1C]/75 text-left">
                  <MapPin className="w-5 h-5 text-brand-pink flex-shrink-0 mt-0.5" />
                  <div className="text-left">
                    <span className="font-bold text-[#1C1C1C] block text-left">Address</span>
                    14 Admiralty Way, Lekki Phase 2, Lagos, Nigeria
                  </div>
                </div>

                {/* Hours item */}
                <div className="flex gap-3 items-start text-[#1C1C1C]/75 text-left">
                  <Clock className="w-5 h-5 text-brand-purple flex-shrink-0 mt-0.5" />
                  <div className="text-left">
                    <span className="font-bold text-[#1C1C1C] block text-left">Salon Hours</span>
                    Monday – Saturday: 9:00 AM – 7:00 PM <br />
                    Sunday: 12:00 PM – 6:00 PM (Appointments only)
                  </div>
                </div>

                {/* Email item */}
                <div className="flex gap-3 items-start text-[#1C1C1C]/75 text-left">
                  <Mail className="w-5 h-5 text-brand-purple flex-shrink-0 mt-0.5" />
                  <div className="text-left">
                    <span className="font-bold text-[#1C1C1C] block text-left">Email Direct</span>
                    concierge@queenshairplace.com
                  </div>
                </div>
              </div>

              {/* Direct Booking Buttons */}
              <div className="pt-4 space-y-3">
                <button
                  onClick={handleWhatsAppChat}
                  className="w-full py-3.5 rounded-2xl bg-green-500/10 hover:bg-green-500 border border-green-500/20 hover:border-green-500 text-[#25D366] hover:text-white font-bold text-xs transition-all flex items-center justify-center gap-2 cursor-pointer shadow-xs"
                >
                  <MessageCircle className="w-4.5 h-4.5 animate-none" />
                  Book Glueless Custom Fitting
                </button>
              </div>
            </div>

            {/* HIGH-END VECTOR MAP REPRESENTATION */}
            <div className="h-56 rounded-[32px] overflow-hidden bg-[#F8F8F8] border border-black/5 relative group shadow-sm text-left">
              {/* Overlay styling for a soft light vector look */}
              <div className="absolute inset-0 bg-[#F8F8F8] opacity-5 z-0" />
              
              {/* Visual geometric grid mimicking roads and blocks */}
              <div className="absolute inset-0 z-10 p-4 flex flex-col justify-between text-left">
                {/* Map Grid Artwork */}
                <div className="absolute inset-0 opacity-[0.06] pointer-events-none" 
                  style={{
                    backgroundImage: `linear-gradient(to right, #1c1c1c 1px, transparent 1px),
                                      linear-gradient(to bottom, #1c1c1c 1px, transparent 1px)`,
                    backgroundSize: "40px 40px"
                  }}
                />

                {/* Diagonal "Admiralty Way" visual road line */}
                <div className="absolute top-[35%] left-0 right-0 h-4 bg-black/[0.03] border-y border-black/[0.05] rotate-12 flex items-center justify-center">
                  <span className="text-[7px] text-[#1C1C1C]/35 tracking-widest uppercase font-mono">Admiralty Way</span>
                </div>

                {/* Lekki Water channel representation */}
                <div className="absolute bottom-0 left-0 right-0 h-16 bg-brand-purple/5 border-t border-brand-purple/10 flex items-center justify-center">
                  <span className="text-[7px] text-[#1C1C1C]/25 tracking-widest uppercase font-mono">Lekki Lagoon Channel</span>
                </div>

                {/* Centered glowing pin overlay */}
                <div className="absolute top-[40%] left-[60%] -translate-x-1/2 -translate-y-1/2 z-20 flex flex-col items-center">
                  {/* Pin ripple circle */}
                  <div className="w-8 h-8 rounded-full bg-brand-pink/20 border border-brand-pink animate-ping absolute" />
                  {/* Real Pin indicator */}
                  <div className="w-5 h-5 rounded-full bg-gradient-to-tr from-brand-purple to-brand-pink border-2 border-white shadow-md flex items-center justify-center relative z-10">
                    <Sparkles className="w-2.5 h-2.5 text-white" />
                  </div>
                  <span className="mt-1.5 px-2.5 py-0.5 rounded-full bg-[#1C1C1C] border border-brand-pink/40 text-[8px] font-bold text-white tracking-wider uppercase whitespace-nowrap shadow-lg">
                    Queens Hair Place
                  </span>
                </div>

                {/* Map Watermark labels */}
                <div className="text-[8px] text-[#1C1C1C]/45 font-mono uppercase tracking-widest text-left">Showroom Locator (Nigeria)</div>
                <div className="text-[8px] text-[#1C1C1C]/45 font-mono tracking-wider text-right uppercase mt-auto z-10">Coordinates: 6.4468° N, 3.4735° E</div>
              </div>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}
