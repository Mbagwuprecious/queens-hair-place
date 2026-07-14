import React, { useState, useRef, useEffect } from "react";
import { Sparkles, ArrowLeftRight } from "lucide-react";
import { motion } from "motion/react";

export default function BeforeAfter() {
  const [sliderPosition, setSliderPosition] = useState(50); // percentage (0 - 100)
  const [isDragging, setIsDragging] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  const handleMove = (clientX: number) => {
    if (containerRef.current) {
      const rect = containerRef.current.getBoundingClientRect();
      const x = clientX - rect.left;
      const percentage = Math.max(0, Math.min(100, (x / rect.width) * 100));
      setSliderPosition(percentage);
    }
  };

  const handleTouchMove = (e: TouchEvent) => {
    if (isDragging && e.touches[0]) {
      handleMove(e.touches[0].clientX);
    }
  };

  const handleMouseMove = (e: MouseEvent) => {
    if (isDragging) {
      handleMove(e.clientX);
    }
  };

  const handleMouseUp = () => {
    setIsDragging(false);
  };

  useEffect(() => {
    if (isDragging) {
      window.addEventListener("mousemove", handleMouseMove);
      window.addEventListener("mouseup", handleMouseUp);
      window.addEventListener("touchmove", handleTouchMove);
      window.addEventListener("touchend", handleMouseUp);
    }
    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
      window.removeEventListener("mouseup", handleMouseUp);
      window.removeEventListener("touchmove", handleTouchMove);
      window.removeEventListener("touchend", handleMouseUp);
    };
  }, [isDragging]);

  return (
    <section 
      id="before-after" 
      className="py-24 relative bg-white border-t border-black/5 overflow-hidden"
    >
      {/* Background decoration */}
      <div className="absolute top-1/2 -left-1/4 w-[500px] h-[500px] bg-brand-purple/5 rounded-full blur-[130px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Title */}
        <div className="text-center space-y-4 mb-16 max-w-2xl mx-auto">
          <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-brand-purple/10 border border-brand-purple/20 text-xs text-brand-purple font-semibold uppercase tracking-wider">
            <Sparkles className="w-3 h-3 text-brand-purple" />
            True Transformation
          </span>
          <h2 className="text-3xl sm:text-5xl font-serif font-bold text-[#1C1C1C]">
            The Melt Comparison
          </h2>
          <p className="text-sm text-[#1C1C1C]/65 font-light leading-relaxed">
            Drag the slider to witness how our premium single-donor lace melts seamlessly into the hairline. Zero filters, just exceptional raw quality.
          </p>
        </div>

        {/* Slider Box Wrapper */}
        <div className="flex justify-center">
          <div 
            ref={containerRef}
            className="relative w-full max-w-3xl aspect-[16/10] sm:aspect-[16/9] rounded-3xl overflow-hidden bg-black/5 border border-black/10 shadow-xl select-none cursor-ew-resize"
            onMouseDown={(e) => {
              setIsDragging(true);
              handleMove(e.clientX);
            }}
            onTouchStart={(e) => {
              setIsDragging(true);
              if (e.touches[0]) handleMove(e.touches[0].clientX);
            }}
          >
            {/* 1. BEFORE IMAGE (Underneath, full size) */}
            <div className="absolute inset-0">
              <img
                src="https://images.unsplash.com/photo-1519699047748-de8e457a634e?auto=format&fit=crop&w=1200&q=80"
                alt="Before Hair Installation"
                className="w-full h-full object-cover pointer-events-none"
                referrerPolicy="no-referrer"
              />
              
              {/* Before Label tag */}
              <div className="absolute bottom-6 left-6 z-20 px-4 py-2 rounded-xl bg-black/70 backdrop-blur-md border border-white/10 text-xs text-white font-medium tracking-wider uppercase">
                Before: Regular Hair
              </div>
            </div>

            {/* 2. AFTER IMAGE (On top, width clipped by slider position) */}
            <div 
              className="absolute inset-y-0 left-0 right-0 overflow-hidden"
              style={{ width: `${sliderPosition}%` }}
            >
              <div className="absolute inset-y-0 left-0 w-[768px] sm:w-[768px] md:w-[768px] lg:w-[768px] xl:w-[768px] h-full" style={{ width: containerRef.current?.getBoundingClientRect().width }}>
                <img
                  src="https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?auto=format&fit=crop&w=1200&q=80"
                  alt="After Zara Luxe Hair Installation"
                  className="w-full h-full object-cover pointer-events-none"
                  referrerPolicy="no-referrer"
                />
              </div>
              
              {/* After Label tag */}
              <div className="absolute bottom-6 left-6 z-20 px-4 py-2 rounded-xl bg-gradient-to-r from-brand-purple to-brand-pink backdrop-blur-md border border-white/10 text-xs text-white font-bold tracking-wider uppercase whitespace-nowrap">
                After: Zara Luxe Melt ✨
              </div>
            </div>

            {/* 3. SLIDER BAR SPLITTER HANDLE */}
            <div 
              className="absolute inset-y-0 z-30 w-1 bg-gradient-to-b from-brand-purple via-brand-pink to-brand-pink"
              style={{ left: `${sliderPosition}%` }}
            >
              {/* Floating Center Ring Button */}
              <div 
                className={`absolute top-1/2 -translate-y-1/2 -translate-x-1/2 w-12 h-12 rounded-full border-2 border-brand-pink text-white flex items-center justify-center shadow-2xl transition-all ${
                  isDragging ? "scale-110 bg-brand-pink/45" : "bg-white/90 hover:scale-105"
                }`}
              >
                <ArrowLeftRight className="w-5 h-5 text-brand-pink animate-none" />
              </div>
            </div>

            {/* Drag helper watermark text overlay */}
            <div className="absolute top-6 left-1/2 -translate-x-1/2 z-20 pointer-events-none text-[10px] text-[#1C1C1C] font-semibold tracking-widest uppercase bg-white/80 backdrop-blur-xs px-3 py-1 rounded-full border border-black/5">
              Drag handle left & right
            </div>
          </div>
        </div>

        {/* Additional Features List */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-16 max-w-5xl mx-auto">
          <div className="p-6 rounded-2xl bg-black/5 border border-black/5 flex gap-4 text-left">
            <div className="w-10 h-10 rounded-xl bg-brand-pink/10 flex items-center justify-center flex-shrink-0 text-brand-pink text-lg">
              ✨
            </div>
            <div>
              <h4 className="text-sm font-bold text-[#1C1C1C]">Flawless Melts</h4>
              <p className="text-xs text-[#1C1C1C]/60 mt-1 leading-relaxed">
                Our HD Swiss lace mimics your real scalp skin pores perfectly, making it practically invisible under any lighting.
              </p>
            </div>
          </div>

          <div className="p-6 rounded-2xl bg-black/5 border border-black/5 flex gap-4 text-left">
            <div className="w-10 h-10 rounded-xl bg-brand-purple/10 flex items-center justify-center flex-shrink-0 text-brand-purple text-lg">
              👑
            </div>
            <div>
              <h4 className="text-sm font-bold text-[#1C1C1C]">Pre-plucked Hairlines</h4>
              <p className="text-xs text-[#1C1C1C]/60 mt-1 leading-relaxed">
                Zara Luxe wigs feature meticulously pre-plucked, custom graduated hairlines with delicate pre-cut baby hairs.
              </p>
            </div>
          </div>

          <div className="p-6 rounded-2xl bg-black/5 border border-black/5 flex gap-4 text-left">
            <div className="w-10 h-10 rounded-xl bg-green-500/10 flex items-center justify-center flex-shrink-0 text-green-600 text-lg">
              ⚡
            </div>
            <div>
              <h4 className="text-sm font-bold text-[#1C1C1C]">Glueless Security</h4>
              <p className="text-xs text-[#1C1C1C]/60 mt-1 leading-relaxed">
                Equipped with custom premium elastic bands and internal silicone combs for 100% secure glueless daily wear.
              </p>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}
