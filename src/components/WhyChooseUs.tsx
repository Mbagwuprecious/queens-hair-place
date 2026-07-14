import React from "react";
import { Gem, Truck, ShieldCheck, Award, Sparkles } from "lucide-react";
import { motion } from "motion/react";

export default function WhyChooseUs() {
  const cards = [
    {
      icon: <Gem className="w-6 h-6 text-brand-purple" />,
      title: "Premium Human Hair",
      description: "100% pure unprocessed human hair sourced ethically from single, young healthy donors. Full, intact cuticles aligned in one direction to guarantee zero tangling."
    },
    {
      icon: <Truck className="w-6 h-6 text-brand-pink" />,
      title: "Nationwide Delivery",
      description: "Fast, secure nationwide delivery across Nigeria. Same-day dispatch within Lagos, and quick 2-4 business days express transit for all other states."
    },
    {
      icon: <ShieldCheck className="w-6 h-6 text-brand-purple" />,
      title: "Secure Payment",
      description: "Shop with absolute peace of mind. We use encrypted payment gateways (supporting cards, direct transfers, and bank links) for safe transactions."
    },
    {
      icon: <Award className="w-6 h-6 text-amber-500" />,
      title: "Exceptional Quality",
      description: "Each wig and bundle is double-drawn for unmatched root-to-tip fullness. Hand-tied on HD Swiss lace to ensure a flawless, un-plucked, custom melt."
    }
  ];

  return (
    <section 
      id="why-us" 
      className="py-24 relative bg-[#F8F8F8] border-t border-black/5 overflow-hidden"
    >
      {/* Background decorations */}
      <div className="absolute top-1/2 right-1/4 w-[350px] h-[350px] bg-brand-purple/5 rounded-full blur-[110px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Heading */}
        <div className="text-center space-y-4 mb-16 max-w-2xl mx-auto">
          <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-brand-pink/10 border border-brand-pink/20 text-xs text-brand-pink font-semibold uppercase tracking-wider">
            <Sparkles className="w-3 h-3 text-brand-pink animate-pulse" />
            The Zara Luxe Distinction
          </span>
          <h2 className="text-3xl sm:text-5xl font-serif font-bold text-[#1C1C1C]">
            Why Choose Our Crown
          </h2>
          <p className="text-sm text-[#1C1C1C]/65 font-light leading-relaxed">
            We don't just sell hair; we engineer self-confidence. Experience the gold standard of beauty, crafted for women who demand nothing less than perfection.
          </p>
        </div>

        {/* 4 Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8">
          {cards.map((card, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              className="p-8 rounded-[28px] glass-card flex flex-col items-start gap-5 transition-all duration-500 hover:-translate-y-2 group relative overflow-hidden text-left"
            >
              {/* Corner soft gradient light on hover */}
              <div className="absolute -top-12 -right-12 w-24 h-24 bg-brand-pink/10 rounded-full blur-xl opacity-0 group-hover:opacity-100 transition-opacity" />

              {/* Icon Container */}
              <div className="p-4 rounded-2xl bg-black/5 border border-black/5 group-hover:bg-brand-pink/10 group-hover:border-brand-pink/30 transition-all">
                {card.icon}
              </div>

              {/* Title & Desc */}
              <div className="space-y-2 text-left">
                <h3 className="text-lg font-serif font-bold text-[#1C1C1C] group-hover:text-brand-pink transition-colors">
                  {card.title}
                </h3>
                <p className="text-xs text-[#1C1C1C]/70 leading-relaxed font-light">
                  {card.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
