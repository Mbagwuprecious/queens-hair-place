import React from "react";
import { Sparkles, ShoppingBag, ArrowRight, ShieldCheck, Gem, Compass } from "lucide-react";
import { motion } from "motion/react";

const heroImage = "/images/luxury_hair_model_1784047109943.jpg";

interface HeroProps {
  onExploreCatalog: () => void;
  onShopCollection: () => void;
}

export default function Hero({ onExploreCatalog, onShopCollection }: HeroProps) {
  // Floating cards around the main image
  const floatingFeatures = [
    {
      icon: <Gem className="w-4 h-4 text-brand-rose" />,
      text: "100% Raw Single-Donor Hair",
      position: "top-12 -left-6 sm:-left-12",
      delay: 0.4
    },
    {
      icon: <Sparkles className="w-4 h-4 text-brand-lavender animate-pulse" />,
      text: "HD Invisible Melt Swiss Lace",
      position: "bottom-32 -right-6 sm:-right-10",
      delay: 0.8
    },
    {
      icon: <ShieldCheck className="w-4 h-4 text-green-400" />,
      text: "Premium Cuticles Intact",
      position: "bottom-12 -left-4 sm:-left-8",
      delay: 0.6
    }
  ];

  return (
    <section 
      id="home" 
      className="relative min-h-screen pt-24 pb-16 overflow-hidden flex items-center justify-center bg-[#F8F8F8]"
    >
      {/* Background Animated Gradient Mesh and Blobs */}
      <div className="absolute inset-0 z-0">
        <div className="absolute top-1/4 -left-1/4 w-[60%] h-[60%] rounded-full bg-brand-purple/10 blur-[140px] animate-pulse-slow" />
        <div className="absolute bottom-1/4 -right-1/4 w-[60%] h-[60%] rounded-full bg-brand-pink/10 blur-[140px] animate-pulse-slow" style={{ animationDelay: "2s" }} />
        
        {/* Soft light streak */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-px h-[600px] bg-gradient-to-b from-brand-lavender/10 via-transparent to-transparent" />
        
        {/* Floating animated grid pattern overlay */}
        <div 
          className="absolute inset-0 opacity-[0.03] pointer-events-none" 
          style={{
            backgroundImage: "radial-gradient(rgba(106, 13, 173, 0.25) 1px, transparent 1px)",
            backgroundSize: "24px 24px"
          }}
        />
      </div>

      {/* Hero Container */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center pt-8">
        
        {/* Hero Left Content */}
        <div className="lg:col-span-7 text-left space-y-6 md:space-y-8 max-w-3xl">
          
          {/* Tagline Badge */}
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full glass border border-black/5 text-[11px] sm:text-xs text-brand-purple font-semibold tracking-wider uppercase bg-white/40 shadow-xs"
          >
            <Sparkles className="w-3.5 h-3.5 text-brand-pink animate-spin" style={{ animationDuration: "8s" }} />
            The Gold Standard of Nigerian Human Hair
          </motion.div>

          {/* Heading */}
          <motion.h1
            initial={{ opacity: 0, y: 25 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="text-4xl sm:text-5xl md:text-6xl font-serif font-bold text-[#1C1C1C] tracking-tight leading-[1.1]"
          >
            Luxury Hair That <br />
            <span className="bg-gradient-to-r from-brand-purple via-brand-pink to-brand-rose bg-clip-text text-transparent">
              Defines Your Beauty.
            </span>
          </motion.h1>

          {/* Supporting text */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="text-sm sm:text-base md:text-lg text-[#1C1C1C]/75 leading-relaxed max-w-xl font-light"
          >
            Discover premium human hair, luxury wigs, bundles, frontals, and closures crafted to enhance your confidence and style. Sourced responsibly, styled beautifully.
          </motion.p>

          {/* Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.3 }}
            className="flex flex-wrap gap-4 pt-2"
          >
            <button
              onClick={onShopCollection}
              className="px-8 py-3.5 rounded-full text-sm font-semibold tracking-wide text-white bg-gradient-to-r from-brand-purple to-brand-pink hover:opacity-95 shadow-[0_4px_25px_-5px_rgba(106,13,173,0.3)] transform hover:scale-[1.02] transition-all cursor-pointer flex items-center gap-2 group"
            >
              <ShoppingBag className="w-4 h-4 text-white group-hover:scale-110 transition-transform" />
              Shop Collection
            </button>
            <button
              onClick={onExploreCatalog}
              className="px-8 py-3.5 rounded-full text-sm font-semibold tracking-wide text-[#1C1C1C] glass hover:bg-[#1C1C1C]/5 hover:border-brand-pink/30 transition-all cursor-pointer flex items-center gap-2 group shadow-xs"
            >
              <Compass className="w-4 h-4 text-brand-purple group-hover:rotate-45 transition-transform" />
              Explore Catalog
              <ArrowRight className="w-4 h-4 opacity-0 group-hover:opacity-100 group-hover:translate-x-1 transition-all" />
            </button>
          </motion.div>

          {/* Mini Stats Grid */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 0.5 }}
            className="grid grid-cols-3 gap-6 sm:gap-10 border-t border-black/5 pt-8"
          >
            <div>
              <p className="text-2xl sm:text-3xl font-serif font-semibold bg-gradient-to-r from-brand-purple to-brand-rose bg-clip-text text-transparent">100%</p>
              <p className="text-[10px] sm:text-xs text-[#1C1C1C]/50 tracking-wide uppercase mt-1">Donor Virgin Hair</p>
            </div>
            <div>
              <p className="text-2xl sm:text-3xl font-serif font-semibold bg-gradient-to-r from-brand-purple to-brand-rose bg-clip-text text-transparent">25k+</p>
              <p className="text-[10px] sm:text-xs text-[#1C1C1C]/50 tracking-wide uppercase mt-1">Muses Styled</p>
            </div>
            <div>
              <p className="text-2xl sm:text-3xl font-serif font-semibold bg-gradient-to-r from-brand-purple to-brand-rose bg-clip-text text-transparent">3-5 Yrs</p>
              <p className="text-[10px] sm:text-xs text-[#1C1C1C]/50 tracking-wide uppercase mt-1">Wig Longevity</p>
            </div>
          </motion.div>

        </div>

        {/* Hero Right Visual Column */}
        <div className="lg:col-span-5 relative flex justify-center items-center">
          
          {/* Central Circular Glowing Background behind image */}
          <div className="absolute w-[80%] aspect-square rounded-full bg-gradient-to-tr from-brand-purple/10 to-brand-pink/15 blur-3xl" />

          {/* Floating Grid panel */}
          <div className="absolute inset-x-0 inset-y-8 border border-black/5 rounded-[40px] rotate-6 bg-[#1C1C1C]/[0.01] -z-10" />

          {/* Main Portrait Frame Container */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95, rotate: -2 }}
            animate={{ opacity: 1, scale: 1, rotate: 0 }}
            transition={{ duration: 1 }}
            className="relative w-full max-w-sm sm:max-w-md aspect-[3/4] rounded-[36px] overflow-hidden glass border border-white shadow-[0_20px_50px_rgba(106,13,173,0.06)] group"
          >
            {/* Elegant glass overlay reflection */}
            <div className="absolute inset-0 bg-gradient-to-tr from-transparent via-white/20 to-white/30 pointer-events-none z-10" />

            {/* Glowing spot highlight */}
            <div className="absolute -top-12 -left-12 w-48 h-48 bg-brand-pink/10 rounded-full blur-2xl z-10" />

            {/* Model Image */}
            <img 
              src={heroImage} 
              alt="Queens Hair place Premium Hair Model" 
              className="w-full h-full object-cover grayscale-[15%] group-hover:scale-[1.03] group-hover:grayscale-0 transition-all duration-700"
              referrerPolicy="no-referrer"
            />

            {/* Bottom model caption */}
            <div className="absolute bottom-6 left-6 right-6 z-20 p-4 rounded-2xl bg-white/60 backdrop-blur-md border border-white/40 flex items-center justify-between text-[#1C1C1C] shadow-sm">
              <div>
                <p className="text-[10px] tracking-widest text-brand-purple font-semibold uppercase">Featured Muse Style</p>
                <p className="text-sm font-serif font-semibold text-[#1C1C1C]">Aurora 13x6 HD Swiss Frontal</p>
              </div>
              <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
            </div>
          </motion.div>

          {/* Floating specification spec cards around the frame */}
          {floatingFeatures.map((feat, idx) => (
            <motion.div
              key={idx}
              className={`absolute ${feat.position} hidden sm:flex items-center gap-2.5 px-4 py-2.5 rounded-2xl bg-white/80 backdrop-blur-md border border-black/5 shadow-md z-20 animate-float`}
              style={{ animationDelay: `${feat.delay * 2}s` }}
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, delay: feat.delay }}
            >
              <div className="p-1.5 rounded-lg bg-black/5">
                {feat.icon}
              </div>
              <span className="text-[11px] font-semibold text-[#1C1C1C] tracking-wide">{feat.text}</span>
            </motion.div>
          ))}

        </div>

      </div>
    </section>
  );
}
