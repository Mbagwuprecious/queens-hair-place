import React, { useState, useEffect } from "react";
import { Star, Quote, ChevronLeft, ChevronRight, Sparkles } from "lucide-react";
import { TESTIMONIALS } from "../data";
import { motion, AnimatePresence } from "motion/react";

export default function Testimonials() {
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % TESTIMONIALS.length);
    }, 8000); // cycle every 8 seconds
    return () => clearInterval(timer);
  }, []);

  const handleNext = () => {
    setCurrentIndex((prev) => (prev + 1) % TESTIMONIALS.length);
  };

  const handlePrev = () => {
    setCurrentIndex((prev) => (prev - 1 + TESTIMONIALS.length) % TESTIMONIALS.length);
  };

  const current = TESTIMONIALS[currentIndex];

  return (
    <section 
      id="testimonials" 
      className="py-24 relative bg-[#F8F8F8] border-t border-black/5 overflow-hidden"
    >
      {/* Background decorations */}
      <div className="absolute top-1/4 -right-1/4 w-[450px] h-[450px] bg-brand-purple/5 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
        
        {/* Section Heading */}
        <div className="space-y-3 mb-16">
          <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-brand-purple/10 border border-brand-purple/20 text-xs text-brand-purple font-semibold uppercase tracking-wider">
            <Sparkles className="w-3 h-3 text-brand-purple" />
            Zara Luxe Muses
          </span>
          <h2 className="text-3xl sm:text-5xl font-serif font-bold text-[#1C1C1C]">
            Loved By Women Nationwide
          </h2>
          <p className="text-sm text-[#1C1C1C]/60 max-w-lg mx-auto font-light">
            Read real feedback from women who elevated their everyday looks with Zara Luxe premium human hair.
          </p>
        </div>

        {/* Carousel Slide Area */}
        <div className="relative min-h-[380px] sm:min-h-[320px] flex items-center justify-center">
          
          <AnimatePresence mode="wait">
            <motion.div
              key={current.id}
              initial={{ opacity: 0, x: 25 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -25 }}
              transition={{ duration: 0.5 }}
              className="w-full p-8 sm:p-12 rounded-[32px] bg-white border border-black/5 relative shadow-xl flex flex-col items-center gap-6"
            >
              {/* Luxury Quote icon watermarked */}
              <Quote className="absolute top-6 left-8 w-14 h-14 text-black/[0.03] -z-10 pointer-events-none" />

              {/* Customer Photo */}
              <div className="relative w-20 h-20 rounded-full overflow-hidden border-2 border-brand-pink shadow-lg p-0.5 bg-gradient-to-tr from-brand-purple to-brand-pink">
                <img
                  src={current.photo}
                  alt={current.name}
                  className="w-full h-full object-cover rounded-full"
                  referrerPolicy="no-referrer"
                />
              </div>

              {/* Rating stars */}
              <div className="flex gap-1 text-amber-500">
                {[...Array(current.rating)].map((_, i) => (
                  <Star key={i} className="w-4.5 h-4.5 fill-amber-500 text-amber-500" />
                ))}
              </div>

              {/* Review Quote text */}
              <blockquote className="text-base sm:text-lg text-[#1C1C1C]/85 leading-relaxed font-light italic max-w-2xl">
                "{current.review}"
              </blockquote>

              {/* Customer credentials */}
              <div className="space-y-1 mt-2">
                <cite className="not-italic text-sm font-bold text-[#1C1C1C] tracking-wide block">
                  {current.name}
                </cite>
                <span className="text-xs text-[#1C1C1C]/50 tracking-wider">
                  {current.location} • Wearing <span className="text-brand-pink font-semibold">{current.hairStyle}</span>
                </span>
              </div>
            </motion.div>
          </AnimatePresence>

          {/* Nav arrows overlay */}
          <button
            onClick={handlePrev}
            className="absolute -left-4 sm:-left-16 top-1/2 -translate-y-1/2 p-3 rounded-full bg-white border border-black/10 text-[#1C1C1C]/80 hover:text-[#1C1C1C] hover:bg-black/5 transition-all cursor-pointer shadow-md"
            title="Previous Review"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>
          <button
            onClick={handleNext}
            className="absolute -right-4 sm:-right-16 top-1/2 -translate-y-1/2 p-3 rounded-full bg-white border border-black/10 text-[#1C1C1C]/80 hover:text-[#1C1C1C] hover:bg-black/5 transition-all cursor-pointer shadow-md"
            title="Next Review"
          >
            <ChevronRight className="w-5 h-5" />
          </button>
        </div>

        {/* Indicator Dots */}
        <div className="flex items-center justify-center gap-2 mt-8">
          {TESTIMONIALS.map((t, idx) => (
            <button
              key={t.id}
              onClick={() => setCurrentIndex(idx)}
              className={`h-2 rounded-full transition-all cursor-pointer ${
                currentIndex === idx 
                  ? "w-8 bg-brand-pink" 
                  : "w-2 bg-black/10 hover:bg-black/20"
              }`}
              title={`View Review ${idx + 1}`}
            />
          ))}
        </div>

      </div>
    </section>
  );
}
