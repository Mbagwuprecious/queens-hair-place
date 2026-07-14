import React, { useState } from "react";
import { ChevronDown, Sparkles, HelpCircle } from "lucide-react";
import { FAQS } from "../data";
import { motion, AnimatePresence } from "motion/react";

export default function FAQ() {
  const [openId, setOpenId] = useState<string | null>(null);

  const toggleFAQ = (id: string) => {
    setOpenId(openId === id ? null : id);
  };

  return (
    <section 
      id="faq" 
      className="py-24 relative bg-[#F8F8F8] border-t border-black/5 overflow-hidden"
    >
      {/* Background ambient lighting */}
      <div className="absolute top-1/2 -right-1/4 w-[400px] h-[400px] bg-brand-pink/5 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Title */}
        <div className="text-center space-y-4 mb-16 max-w-2xl mx-auto">
          <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-brand-purple/10 border border-brand-purple/20 text-xs text-brand-purple font-semibold uppercase tracking-wider">
            <HelpCircle className="w-3.5 h-3.5 text-brand-purple" />
            Support Hub
          </span>
          <h2 className="text-3xl sm:text-5xl font-serif font-bold text-[#1C1C1C]">
            Common Inquiries
          </h2>
          <p className="text-sm text-[#1C1C1C]/65 font-light leading-relaxed">
            Everything you need to know about purchasing, shipping, custom coloring, and loving your Zara Luxe hair.
          </p>
        </div>

        {/* FAQ Accordion List */}
        <div className="space-y-4">
          {FAQS.map((faq, idx) => {
            const isOpen = openId === faq.id;
            return (
              <motion.div
                key={faq.id}
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.4, delay: idx * 0.05 }}
                className={`rounded-2xl border transition-all duration-300 overflow-hidden ${
                  isOpen 
                    ? "border-brand-pink/30 bg-white shadow-md" 
                    : "border-black/5 bg-white hover:border-black/10"
                }`}
              >
                {/* Accordion Header */}
                <button
                  onClick={() => toggleFAQ(faq.id)}
                  className="w-full text-left p-6 sm:p-7 flex items-center justify-between gap-4 cursor-pointer focus:outline-none"
                >
                  <span className="text-sm sm:text-base font-bold text-[#1C1C1C] pr-2">
                    {faq.question}
                  </span>
                  <div className={`p-2 rounded-full transition-transform duration-300 ${
                    isOpen ? "bg-brand-pink text-white rotate-180" : "bg-black/5 text-[#1C1C1C]/50"
                  }`}>
                    <ChevronDown className="w-4 h-4" />
                  </div>
                </button>

                {/* Accordion Content with smooth height transition */}
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3 }}
                    >
                      <div className="px-6 pb-6 sm:px-7 sm:pb-7 pt-0 text-xs sm:text-sm text-[#1C1C1C]/75 leading-relaxed font-light border-t border-black/5 text-left">
                        {faq.answer}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            );
          })}
        </div>

        {/* Call to action */}
        <div className="mt-12 text-center p-8 rounded-3xl bg-white border border-black/5 shadow-xs max-w-lg mx-auto">
          <h4 className="text-sm font-bold text-[#1C1C1C]">Still have questions?</h4>
          <p className="text-xs text-[#1C1C1C]/60 mt-1">Our concierge team is available 24/7 on WhatsApp to guide you.</p>
          <a
            href="https://wa.me/2348000000000?text=Hello%20Zara%20Luxe%20Support%2C%20I%20have%20a%20question%20regarding%20shipping%20and%20stock."
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1.5 mt-4 px-5 py-2.5 bg-green-500/10 border border-green-500/20 hover:bg-green-500 hover:text-white rounded-full text-xs font-semibold text-[#25D366] transition-all"
          >
            Chat with Concierge
          </a>
        </div>

      </div>
    </section>
  );
}
