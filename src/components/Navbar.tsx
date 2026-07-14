import React, { useState, useEffect } from "react";
import { 
  Home, 
  ShoppingBag, 
  Heart, 
  BookOpen, 
  Phone, 
  Search, 
  Sparkles,
  MessageCircle, 
  X,
  User
} from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

interface NavbarProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
  cartCount: number;
  wishlistCount: number;
  onOpenCart: () => void;
  onOpenWishlist: () => void;
  onOpenAIStylist: () => void;
}

export default function Navbar({
  activeTab,
  setActiveTab,
  cartCount,
  wishlistCount,
  onOpenCart,
  onOpenWishlist,
  onOpenAIStylist
}: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToSection = (id: string) => {
    setActiveTab(id);
    const element = document.getElementById(id);
    if (element) {
      const offset = 80; // height of navbar
      const bodyRect = document.body.getBoundingClientRect().top;
      const elementRect = element.getBoundingClientRect().top;
      const elementPosition = elementRect - bodyRect;
      const offsetPosition = elementPosition - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: "smooth"
      });
    }
  };

  const menuItems = [
    { id: "home", label: "Home" },
    { id: "categories", label: "Collection" },
    { id: "catalog", label: "Catalog" },
    { id: "before-after", label: "Results" },
    { id: "testimonials", label: "Reviews" },
    { id: "faq", label: "FAQ" },
    { id: "contact", label: "Contact" }
  ];

  const handleWhatsAppRedirect = () => {
    window.open("https://wa.me/2348000000000?text=Hello%20Queens%20Hair%20place%2C%20I%20would%20like%20to%20inquire%20about%20your%20premium%20hair%20collections.", "_blank");
  };

  return (
    <>
      {/* Desktop Sticky Header */}
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          scrolled 
            ? "bg-white/40 backdrop-blur-lg border-b border-black/5 shadow-lg" 
            : "bg-transparent border-b border-transparent"
        }`}
      >
        {/* Announcement Bar */}
        <AnimatePresence initial={false}>
          {!scrolled && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.3, ease: "easeInOut" }}
              className="bg-gradient-to-r from-brand-purple via-brand-pink to-brand-rose bg-[length:200%_auto] animate-shimmer py-2 px-4 text-center text-[10px] sm:text-xs font-semibold tracking-wider uppercase text-white shadow-md overflow-hidden relative z-50"
            >
              <span className="inline-flex items-center gap-1.5 justify-center w-full">
                <Sparkles className="w-3.5 h-3.5 text-white animate-pulse" />
                Enjoy 10% OFF Your First Order • CODE: QUEENSHAIR10
                <button 
                  onClick={() => scrollToSection("catalog")} 
                  className="underline hover:text-brand-dark transition-colors cursor-pointer ml-1 font-bold"
                >
                  Shop Now
                </button>
              </span>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Main Navbar Row */}
        <div className={`max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between transition-all duration-300 ${
          scrolled ? "py-3" : "py-5"
        }`}>
          
          {/* Logo */}
          <button 
            onClick={() => scrollToSection("home")}
            className="flex items-center gap-2 group cursor-pointer focus:outline-none"
          >
            <span className="text-2xl font-serif font-bold bg-gradient-to-r from-brand-purple via-brand-pink to-brand-rose bg-clip-text text-transparent tracking-tight group-hover:opacity-90 transition-opacity">
              QUEENS HAIR PLACE
            </span>
            <div className="w-1.5 h-1.5 rounded-full bg-brand-pink shadow-[0_0_10px_#FF5FA2]" />
          </button>

          {/* Desktop Links */}
          <nav className="hidden lg:flex items-center gap-8">
            {menuItems.map((item) => (
              <button
                key={item.id}
                onClick={() => scrollToSection(item.id)}
                className={`text-sm font-medium uppercase tracking-widest transition-colors relative py-1 cursor-pointer focus:outline-none ${
                  activeTab === item.id 
                    ? "text-brand-purple font-bold" 
                    : "text-[#1C1C1C]/75 hover:text-[#1C1C1C]"
                }`}
              >
                {item.label}
                {activeTab === item.id && (
                  <motion.div 
                    layoutId="navbar-indicator"
                    className="absolute bottom-0 left-0 right-0 h-0.5 bg-gradient-to-r from-brand-purple to-brand-pink"
                    transition={{ type: "spring", stiffness: 380, damping: 30 }}
                  />
                )}
              </button>
            ))}
          </nav>

          {/* Right Controls */}
          <div className="flex items-center gap-4">
            
            {/* Search Toggle */}
            <div className="relative">
              <AnimatePresence>
                {searchOpen && (
                  <motion.div
                    initial={{ width: 0, opacity: 0 }}
                    animate={{ width: 200, opacity: 1 }}
                    exit={{ width: 0, opacity: 0 }}
                    className="absolute right-10 top-1/2 -translate-y-1/2 overflow-hidden flex items-center bg-black/5 border border-black/10 rounded-full px-3 py-1"
                  >
                    <input
                      type="text"
                      placeholder="Search luxury hair..."
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      className="bg-transparent text-xs text-[#1C1C1C] focus:outline-none w-full pr-6"
                      onKeyDown={(e) => {
                        if (e.key === 'Enter') {
                          // trigger search in catalog
                          scrollToSection("catalog");
                          const searchInput = document.getElementById("catalog-search-input") as HTMLInputElement;
                          if (searchInput) {
                            searchInput.value = searchQuery;
                            searchInput.dispatchEvent(new Event('input', { bubbles: true }));
                          }
                          setSearchOpen(false);
                        }
                      }}
                    />
                    {searchQuery && (
                      <button onClick={() => setSearchQuery("")} className="absolute right-3 text-[#1C1C1C]/50 hover:text-[#1C1C1C]">
                        <X className="w-3.5 h-3.5" />
                      </button>
                    )}
                  </motion.div>
                )}
              </AnimatePresence>
              <button
                onClick={() => setSearchOpen(!searchOpen)}
                className="p-2 text-[#1C1C1C]/85 hover:text-[#1C1C1C] bg-black/5 hover:bg-black/10 rounded-full transition-colors cursor-pointer"
                title="Search Products"
              >
                <Search className="w-4.5 h-4.5" />
              </button>
            </div>

            {/* Shopping Bag */}
            <button
              onClick={onOpenCart}
              className="p-2 text-[#1C1C1C]/85 hover:text-[#1C1C1C] bg-black/5 hover:bg-black/10 rounded-full relative transition-colors cursor-pointer"
              title="Shopping Bag"
            >
              <ShoppingBag className="w-4.5 h-4.5" />
              {cartCount > 0 && (
                <span className="absolute -top-1 -right-1 w-4 h-4 bg-brand-pink text-white text-[9px] font-bold rounded-full flex items-center justify-center animate-bounce">
                  {cartCount}
                </span>
              )}
            </button>

            {/* AI Assistant Call */}
            <button
              onClick={onOpenAIStylist}
              className="hidden sm:flex items-center gap-2 px-4 py-2 rounded-full text-xs font-semibold bg-gradient-to-r from-brand-purple to-brand-pink hover:opacity-95 text-white shadow-[0_4px_15px_rgba(106,13,173,0.15)] transition-all transform hover:scale-105 cursor-pointer"
            >
              <Sparkles className="w-3.5 h-3.5 text-brand-rose animate-pulse" />
              AI Stylist
            </button>

            {/* WhatsApp Contact */}
            <button
              onClick={handleWhatsAppRedirect}
              className="p-2 text-[#25D366] hover:text-[#128C7E] bg-black/5 hover:bg-black/10 rounded-full transition-colors cursor-pointer"
              title="Contact on WhatsApp"
            >
              <MessageCircle className="w-4.5 h-4.5" />
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Sticky Floating Bottom Navigation Capsule */}
      <div className="lg:hidden fixed bottom-6 left-0 right-0 z-50 px-4 flex justify-center pointer-events-none">
        <div className="pointer-events-auto flex items-center justify-around w-full max-w-sm px-6 py-3 rounded-full bg-white/70 backdrop-blur-lg border border-black/5 shadow-[0_10px_35px_-5px_rgba(106,13,173,0.12)] relative">
          
          {/* Glowing underlying pink mesh */}
          <div className="absolute inset-0 rounded-full bg-brand-purple/5 -z-10 blur-xl pointer-events-none" />

          {/* Tab buttons */}
          <button
            onClick={() => scrollToSection("home")}
            className="flex flex-col items-center justify-center text-[#1C1C1C]/60 hover:text-[#1C1C1C] transition-colors cursor-pointer"
          >
            <Home className={`w-5 h-5 ${activeTab === "home" ? "text-brand-purple scale-110" : ""}`} />
            <span className={`text-[9px] mt-0.5 ${activeTab === "home" ? "text-brand-purple font-semibold" : ""}`}>Home</span>
          </button>

          <button
            onClick={() => scrollToSection("categories")}
            className="flex flex-col items-center justify-center text-[#1C1C1C]/60 hover:text-[#1C1C1C] transition-colors cursor-pointer"
          >
            <BookOpen className={`w-5 h-5 ${activeTab === "categories" ? "text-brand-purple scale-110" : ""}`} />
            <span className={`text-[9px] mt-0.5 ${activeTab === "categories" ? "text-brand-purple font-semibold" : ""}`}>Shop</span>
          </button>

          <button
            onClick={onOpenWishlist}
            className="flex flex-col items-center justify-center text-[#1C1C1C]/60 hover:text-[#1C1C1C] relative transition-colors cursor-pointer"
          >
            <Heart className={`w-5 h-5 ${wishlistCount > 0 ? "text-brand-rose fill-brand-pink" : ""}`} />
            <span className="text-[9px] mt-0.5">Wishlist</span>
            {wishlistCount > 0 && (
              <span className="absolute top-0 right-1 w-2.5 h-2.5 bg-brand-pink rounded-full border border-white" />
            )}
          </button>

          <button
            onClick={() => scrollToSection("catalog")}
            className="flex flex-col items-center justify-center text-[#1C1C1C]/60 hover:text-[#1C1C1C] transition-colors cursor-pointer"
          >
            <ShoppingBag className={`w-5 h-5 ${activeTab === "catalog" ? "text-brand-purple scale-110" : ""}`} />
            <span className={`text-[9px] mt-0.5 ${activeTab === "catalog" ? "text-brand-purple font-semibold" : ""}`}>Catalog</span>
          </button>

          <button
            onClick={() => scrollToSection("contact")}
            className="flex flex-col items-center justify-center text-[#1C1C1C]/60 hover:text-[#1C1C1C] transition-colors cursor-pointer"
          >
            <Phone className={`w-5 h-5 ${activeTab === "contact" ? "text-brand-purple scale-110" : ""}`} />
            <span className={`text-[9px] mt-0.5 ${activeTab === "contact" ? "text-brand-purple font-semibold" : ""}`}>Contact</span>
          </button>
        </div>
      </div>
    </>
  );
}
