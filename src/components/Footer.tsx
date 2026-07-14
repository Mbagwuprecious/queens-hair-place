import React, { useState } from "react";
import { 
  Instagram, 
  Facebook, 
  Twitter, 
  Sparkles, 
  MapPin, 
  Phone, 
  Mail, 
  Send, 
  Check 
} from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

interface FooterProps {
  onScrollToSection: (id: string) => void;
}

export default function Footer({ onScrollToSection }: FooterProps) {
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (email.trim()) {
      setSubscribed(true);
      setEmail("");
      setTimeout(() => setSubscribed(false), 5000);
    }
  };

  return (
    <footer className="bg-[#F8F8F8] border-t border-black/5 pt-20 pb-10 relative overflow-hidden text-left">
      {/* Background soft glowing spot */}
      <div className="absolute bottom-0 right-0 w-[300px] h-[300px] bg-brand-purple/5 rounded-full blur-[100px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-12 pb-16 border-b border-black/5">
          
          {/* Col 1: Brand Signature (Span 4) */}
          <div className="lg:col-span-4 space-y-6 text-left">
            <button 
              onClick={() => onScrollToSection("home")}
              className="flex items-center gap-2 group focus:outline-none cursor-pointer"
            >
              <span className="text-2xl font-serif font-bold bg-gradient-to-r from-brand-purple to-brand-pink bg-clip-text text-transparent tracking-widest">
                QUEENS HAIR PLACE
              </span>
              <div className="w-1.5 h-1.5 rounded-full bg-brand-pink shadow-[0_0_10px_#FF5FA2]" />
            </button>
            <p className="text-xs sm:text-sm text-[#1C1C1C]/55 leading-relaxed font-light text-left">
              Nigeria's premier luxury human hair brand. Sourcing the finest single-donor donor hair to hand-craft high-definition wig systems that amplify your natural crown.
            </p>

            {/* Social Icons */}
            <div className="flex items-center gap-4">
              <a 
                href="https://instagram.com/queens_hairplace2" 
                target="_blank" 
                rel="noreferrer"
                className="p-2.5 rounded-xl bg-white border border-black/10 hover:border-brand-pink text-[#1C1C1C]/70 hover:text-[#1C1C1C] transition-all hover:scale-105"
                title="Instagram Lookbook"
              >
                <Instagram className="w-4 h-4" />
              </a>
              <a 
                href="https://facebook.com/zaraluxe" 
                target="_blank" 
                rel="noreferrer"
                className="p-2.5 rounded-xl bg-white border border-black/10 hover:border-brand-pink text-[#1C1C1C]/70 hover:text-[#1C1C1C] transition-all hover:scale-105"
                title="Facebook Store"
              >
                <Facebook className="w-4 h-4" />
              </a>
              <a 
                href="https://twitter.com/zaraluxe" 
                target="_blank" 
                rel="noreferrer"
                className="p-2.5 rounded-xl bg-white border border-black/10 hover:border-brand-pink text-[#1C1C1C]/70 hover:text-[#1C1C1C] transition-all hover:scale-105"
                title="Twitter Support"
              >
                <Twitter className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Col 2: Navigation Links (Span 2) */}
          <div className="lg:col-span-2 space-y-4 text-left">
            <h4 className="text-xs uppercase font-bold tracking-widest text-brand-purple">Sitemap</h4>
            <ul className="space-y-2.5 text-xs sm:text-sm text-left">
              {[
                { id: "home", label: "Home" },
                { id: "categories", label: "Categories" },
                { id: "catalog", label: "Catalog" },
                { id: "before-after", label: "Results" },
                { id: "testimonials", label: "Testimonials" },
                { id: "faq", label: "FAQ Support" }
              ].map((item) => (
                <li key={item.id} className="text-left">
                  <button
                    onClick={() => onScrollToSection(item.id)}
                    className="text-[#1C1C1C]/65 hover:text-brand-pink transition-colors cursor-pointer text-left focus:outline-none"
                  >
                    {item.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 3: Collection items (Span 3) */}
          <div className="lg:col-span-3 space-y-4 text-left">
            <h4 className="text-xs uppercase font-bold tracking-widest text-brand-purple">Featured Wigs</h4>
            <ul className="space-y-2.5 text-xs sm:text-sm text-[#1C1C1C]/65 text-left">
              <li className="text-left">
                <button onClick={() => onScrollToSection("catalog")} className="hover:text-brand-pink cursor-pointer text-left">
                  Aurora Bone Straight Wig
                </button>
              </li>
              <li className="text-left">
                <button onClick={() => onScrollToSection("catalog")} className="hover:text-brand-pink cursor-pointer text-left">
                  Lagos Queen Deep Wave
                </button>
              </li>
              <li className="text-left">
                <button onClick={() => onScrollToSection("catalog")} className="hover:text-brand-pink cursor-pointer text-left">
                  Honey Blonde Piano Bob
                </button>
              </li>
              <li className="text-left">
                <button onClick={() => onScrollToSection("catalog")} className="hover:text-brand-pink cursor-pointer text-left">
                  Goddess Water Wave HD
                </button>
              </li>
              <li className="text-left">
                <button onClick={() => onScrollToSection("catalog")} className="hover:text-brand-pink cursor-pointer text-left">
                  Pixie Cut Closure Wig
                </button>
              </li>
            </ul>
          </div>

          {/* Col 4: Newsletter Box (Span 3) */}
          <div className="lg:col-span-3 space-y-4 text-left">
            <h4 className="text-xs uppercase font-bold tracking-widest text-brand-purple">Newsletter</h4>
            <p className="text-xs text-[#1C1C1C]/55 leading-relaxed font-light text-left">
              Join the Queens Hair place inner circle. Receive priority notifications for flash restocks, VIP sales, and new wig lookbooks.
            </p>

            <form onSubmit={handleSubscribe} className="space-y-2 text-left">
              <div className="flex items-center bg-white rounded-xl border border-black/10 px-3 py-2 focus-within:border-brand-pink/50 transition-all text-left">
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Your luxury email address"
                  className="bg-transparent text-xs text-[#1C1C1C] placeholder-[#1C1C1C]/35 focus:outline-none w-full py-1 text-left"
                />
                <button
                  type="submit"
                  className="p-2 bg-brand-pink hover:bg-brand-pink/90 rounded-lg text-white transition-all transform hover:scale-105 cursor-pointer flex-shrink-0"
                  title="Subscribe"
                >
                  <Send className="w-3.5 h-3.5" />
                </button>
              </div>

              <AnimatePresence>
                {subscribed && (
                  <motion.div
                    initial={{ opacity: 0, y: 5 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 5 }}
                    className="flex items-center gap-1.5 text-[10px] text-green-600 font-semibold"
                  >
                    <Check className="w-3 h-3" />
                    Subscribed to lookbook alerts!
                  </motion.div>
                )}
              </AnimatePresence>
            </form>
          </div>

        </div>

        {/* Sub-Footer Copyright Area */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-[11px] text-[#1C1C1C]/40 tracking-wider">
            © {new Date().getFullYear()} Queens Hair place Premium Hair. All Rights Reserved.
          </p>
          <div className="flex items-center gap-6 text-[11px] text-[#1C1C1C]/40">
            <a href="#home" className="hover:text-[#1C1C1C] transition-colors">Privacy Policy</a>
            <a href="#home" className="hover:text-[#1C1C1C] transition-colors">Terms of Service</a>
            <a href="#home" className="hover:text-[#1C1C1C] transition-colors">Showroom Fittings</a>
          </div>
        </div>

      </div>
    </footer>
  );
}
