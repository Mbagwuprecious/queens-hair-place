import React, { useRef } from "react";
import { ChevronLeft, ChevronRight, Sparkles } from "lucide-react";
import { CATEGORIES } from "../data";
import { motion } from "motion/react";

interface CategoriesProps {
  onSelectCategory: (categoryName: string) => void;
}

export default function Categories({ onSelectCategory }: CategoriesProps) {
  const scrollContainerRef = useRef<HTMLDivElement>(null);

  const scroll = (direction: "left" | "right") => {
    if (scrollContainerRef.current) {
      const scrollAmount = direction === "left" ? -350 : 350;
      scrollContainerRef.current.scrollBy({
        left: scrollAmount,
        behavior: "smooth"
      });
    }
  };

  return (
    <section 
      id="categories" 
      className="py-20 relative bg-[#F8F8F8] overflow-hidden border-t border-black/5"
    >
      {/* Background elements */}
      <div className="absolute top-1/2 right-0 w-[400px] h-[400px] bg-brand-pink/5 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12">
          <div>
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-brand-purple/5 border border-brand-purple/10 text-xs text-brand-purple font-semibold uppercase tracking-wider mb-3">
              <Sparkles className="w-3 h-3 text-brand-pink" />
              Exquisite Curation
            </div>
            <h2 className="text-3xl sm:text-4xl font-serif font-bold text-[#1C1C1C]">
              Browse Our Collections
            </h2>
            <p className="text-sm text-[#1C1C1C]/75 mt-2 max-w-lg font-light leading-relaxed">
              Explore meticulously hand-crafted wigs, raw bundles, and frontal systems designed to perfectly accentuate your crown.
            </p>
          </div>

          {/* Carousel Arrows */}
          <div className="flex items-center gap-3 mt-4 md:mt-0">
            <button
              onClick={() => scroll("left")}
              className="p-3 rounded-full bg-black/5 border border-black/5 text-[#1C1C1C]/80 hover:text-brand-purple hover:bg-brand-purple/5 hover:border-brand-purple/10 transition-all cursor-pointer"
              title="Previous Categories"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <button
              onClick={() => scroll("right")}
              className="p-3 rounded-full bg-black/5 border border-black/5 text-[#1C1C1C]/80 hover:text-brand-purple hover:bg-brand-purple/5 hover:border-brand-purple/10 transition-all cursor-pointer"
              title="Next Categories"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Categories Carousel Horizontal Scrolling Track */}
        <div
          ref={scrollContainerRef}
          className="flex items-center gap-6 overflow-x-auto pb-8 scrollbar-none snap-x snap-mandatory"
          style={{ scrollbarWidth: "none", msOverflowStyle: "none" }}
        >
          {CATEGORIES.map((cat, idx) => (
            <motion.div
              key={cat.id}
              className="flex-shrink-0 w-64 sm:w-72 snap-start"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.5, delay: idx * 0.05 }}
            >
              <div 
                onClick={() => onSelectCategory(cat.name)}
                className="group relative h-96 rounded-3xl overflow-hidden glass border border-black/5 shadow-md cursor-pointer transform transition-all duration-500 hover:-translate-y-2 hover:border-brand-pink/30 hover:shadow-[0_12px_30px_rgba(255,95,162,0.12)] bg-white/40"
              >
                {/* Image overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-black via-black/25 to-transparent z-10 opacity-80 group-hover:opacity-75 transition-opacity" />
                
                {/* Delicate pink gradient highlight on top edge */}
                <div className="absolute inset-x-0 top-0 h-0.5 bg-gradient-to-r from-brand-purple to-brand-pink opacity-0 group-hover:opacity-100 transition-opacity z-20" />

                {/* Category Image */}
                <img
                  src={cat.image}
                  alt={cat.name}
                  className="w-full h-full object-cover transition-transform duration-700 ease-out scale-100 group-hover:scale-105"
                  loading="lazy"
                  referrerPolicy="no-referrer"
                />

                {/* Category Text Information */}
                <div className="absolute bottom-6 left-6 right-6 z-20 transition-all duration-300">
                  <span className="text-[10px] uppercase font-semibold tracking-wider text-brand-pink bg-brand-pink/10 px-2.5 py-1 rounded-full border border-brand-pink/20">
                    {cat.itemCount} Designs
                  </span>
                  <h3 className="text-xl sm:text-2xl font-serif font-medium text-white mt-3 group-hover:text-brand-pink transition-colors">
                    {cat.name}
                  </h3>
                  <p className="text-[11px] text-white/70 tracking-wider font-light mt-1 uppercase flex items-center gap-1.5 opacity-0 group-hover:opacity-100 transition-opacity">
                    View Catalog <ChevronRight className="w-3 h-3 text-brand-pink" />
                  </p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
