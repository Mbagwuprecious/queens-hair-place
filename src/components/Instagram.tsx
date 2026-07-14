import React from "react";
import { Instagram, Heart, MessageCircle, Sparkles } from "lucide-react";
import { INSTAGRAM_POSTS } from "../data";
import { motion } from "motion/react";

export default function InstagramGallery() {
  const handleInstagramRedirect = () => {
    window.open("https://instagram.com/zaraluxe", "_blank");
  };

  return (
    <section 
      id="instagram" 
      className="py-24 relative bg-white border-t border-black/5 overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Header */}
        <div className="text-center space-y-4 mb-16 max-w-2xl mx-auto">
          <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-brand-pink/10 border border-brand-pink/20 text-xs text-brand-pink font-semibold uppercase tracking-wider">
            <Instagram className="w-3.5 h-3.5 text-brand-pink" />
            Social Lookbook
          </span>
          <h2 className="text-3xl sm:text-5xl font-serif font-bold text-[#1C1C1C]">
            Instagram Lookbook
          </h2>
          <p className="text-sm text-[#1C1C1C]/65 font-light leading-relaxed">
            Follow <span className="text-brand-pink font-semibold cursor-pointer" onClick={handleInstagramRedirect}>@ZaraLuxe</span> on Instagram for daily melt inspiration, styled tutorials, client reviews, and flash collections.
          </p>
        </div>

        {/* Pinterest-style Masonry Grid */}
        <div className="columns-1 sm:columns-2 lg:columns-4 gap-6 space-y-6">
          {INSTAGRAM_POSTS.map((post, idx) => (
            <motion.div
              key={post.id}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              className="break-inside-avoid relative rounded-[28px] overflow-hidden bg-black/5 border border-black/5 group cursor-pointer shadow-sm transform transition-transform duration-500 hover:-translate-y-1.5"
              onClick={handleInstagramRedirect}
            >
              {/* Cover overlay for hover */}
              <div className="absolute inset-0 bg-gradient-to-t from-brand-purple/90 via-brand-pink/40 to-black/10 opacity-0 group-hover:opacity-100 transition-all duration-500 z-10 flex flex-col justify-end p-6 space-y-4" />

              {/* Central Floating Instagram Icon on Hover */}
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 opacity-0 group-hover:opacity-100 transition-all duration-500 z-20 pointer-events-none">
                <div className="p-4 rounded-full bg-white/10 backdrop-blur-md border border-white/25 scale-75 group-hover:scale-100 transition-transform duration-500 shadow-xl">
                  <Instagram className="w-8 h-8 text-white" />
                </div>
              </div>

              {/* Post Content on Hover (Bottom) */}
              <div className="absolute bottom-0 inset-x-0 z-20 p-6 transform translate-y-8 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-500 flex flex-col gap-3">
                <p className="text-xs text-white/95 font-light line-clamp-3 leading-relaxed text-left">
                  {post.caption}
                </p>
                <div className="flex items-center gap-4 text-white text-xs font-semibold pt-2 border-t border-white/10">
                  <span className="flex items-center gap-1">
                    <Heart className="w-4.5 h-4.5 fill-white text-white" /> {post.likes}
                  </span>
                  <span className="flex items-center gap-1">
                    <MessageCircle className="w-4.5 h-4.5 fill-white text-white" /> {post.comments}
                  </span>
                </div>
              </div>

              {/* Main Image */}
              <img
                src={post.imageUrl}
                alt={`Zara Luxe Lookbook Post`}
                className="w-full h-auto object-cover scale-100 group-hover:scale-105 transition-transform duration-700 ease-out"
                loading="lazy"
                referrerPolicy="no-referrer"
              />
            </motion.div>
          ))}
        </div>

        {/* CTA Button */}
        <div className="flex justify-center mt-12">
          <button
            onClick={handleInstagramRedirect}
            className="px-8 py-3.5 rounded-full text-xs font-semibold tracking-wider uppercase text-[#1C1C1C] bg-black/5 border border-black/10 hover:border-brand-pink/40 hover:bg-black/10 transition-all flex items-center gap-2 transform hover:scale-[1.02] cursor-pointer"
          >
            <Instagram className="w-4 h-4 text-brand-pink animate-none" />
            Join the Muses on Instagram
          </button>
        </div>

      </div>
    </section>
  );
}
