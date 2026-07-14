import React, { useState, useEffect } from "react";
import { 
  X, 
  Trash2, 
  ShoppingBag, 
  Sparkles, 
  MessageCircle, 
  Heart,
  Plus, 
  Minus, 
  ArrowRight,
  ChevronRight,
  Info
} from "lucide-react";
import { PRODUCTS } from "./data";
import { HairProduct, CartItem } from "./types";
import { motion, AnimatePresence } from "motion/react";

// Import modular subcomponents
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Categories from "./components/Categories";
import Catalog from "./components/Catalog";
import WhyChooseUs from "./components/WhyChooseUs";
import BeforeAfter from "./components/BeforeAfter";
import Testimonials from "./components/Testimonials";
import InstagramGallery from "./components/Instagram";
import FAQ from "./components/FAQ";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import AIStylist from "./components/AIStylist";

export default function App() {
  const [activeTab, setActiveTab] = useState("home");
  const [cart, setCart] = useState<CartItem[]>([]);
  const [wishlist, setWishlist] = useState<HairProduct[]>([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isWishlistOpen, setIsWishlistOpen] = useState(false);
  const [isAIStylistOpen, setIsAIStylistOpen] = useState(false);
  const [selectedCategoryFromHome, setSelectedCategoryFromHome] = useState<string | null>(null);

  // Sync scroll with navigation highlights
  useEffect(() => {
    const handleScroll = () => {
      const sections = ["home", "categories", "catalog", "before-after", "testimonials", "faq", "contact"];
      const scrollPosition = window.scrollY + 200;

      for (const section of sections) {
        const el = document.getElementById(section);
        if (el) {
          const top = el.offsetTop;
          const height = el.offsetHeight;
          if (scrollPosition >= top && scrollPosition < top + height) {
            setActiveTab(section);
            break;
          }
        }
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // 1. ADD TO CART LOGIC (calculates customized adjustments based on length & density)
  const handleAddToCart = (product: HairProduct, length: number, color: string, density: string) => {
    // Length fee adjustments (₦12,000 per 2-inch addition from base)
    const lengthDiff = length - product.length;
    const lengthAdjustment = lengthDiff > 0 ? lengthDiff * 12000 : 0;
    
    // Density fee adjustments (₦45,000 for 250% upgrade)
    const densityAdjustment = density === "250%" ? 45000 : 0;
    
    const finalUnitPrice = product.price + lengthAdjustment + densityAdjustment;

    // Create a copy of product with customized details and prices
    const customizedProduct = {
      ...product,
      price: finalUnitPrice,
      length: length,
      color: color,
      density: density
    };

    const existingIndex = cart.findIndex(
      (item) => 
        item.product.id === product.id && 
        item.selectedLength === length && 
        item.selectedColor === color && 
        item.selectedDensity === density
    );

    if (existingIndex > -1) {
      const updatedCart = [...cart];
      updatedCart[existingIndex].quantity += 1;
      setCart(updatedCart);
    } else {
      setCart([...cart, {
        product: customizedProduct,
        quantity: 1,
        selectedLength: length,
        selectedColor: color,
        selectedDensity: density
      }]);
    }

    // Open Cart Drawer
    setIsCartOpen(true);
  };

  // 2. WISHLIST TOGGLE LOGIC
  const handleAddToWishlist = (product: HairProduct) => {
    const exists = wishlist.some((item) => item.id === product.id);
    if (exists) {
      setWishlist(wishlist.filter((item) => item.id !== product.id));
    } else {
      setWishlist([...wishlist, product]);
    }
  };

  // Update Cart quantities
  const handleUpdateQuantity = (idx: number, delta: number) => {
    const updated = [...cart];
    updated[idx].quantity += delta;
    if (updated[idx].quantity <= 0) {
      updated.splice(idx, 1);
    }
    setCart(updated);
  };

  // Remove from Cart
  const handleRemoveFromCart = (idx: number) => {
    const updated = [...cart];
    updated.splice(idx, 1);
    setCart(updated);
  };

  // Calculate Subtotal
  const cartSubtotal = cart.reduce((total, item) => total + (item.product.price * item.quantity), 0);

  // Formats currency standard
  const formatNaira = (amount: number) => {
    return new Intl.NumberFormat("en-NG", {
      style: "currency",
      currency: "NGN",
      maximumFractionDigits: 0
    }).format(amount);
  };

  // Checkout via WhatsApp (Popular, reliable full-stack pattern in Nigerian e-commerce)
  const handleCheckoutWhatsApp = () => {
    if (cart.length === 0) return;

    let textMessage = "✨ *QUEENS HAIR PLACE - NEW CUSTOMER ORDER* ✨\n\nI would like to purchase the following luxury styles:\n\n";
    
    cart.forEach((item, idx) => {
      textMessage += `${idx + 1}. *${item.product.name}*\n`;
      textMessage += `   • Length: ${item.selectedLength} inches\n`;
      textMessage += `   • Density: ${item.selectedDensity}\n`;
      textMessage += `   • Color: ${item.selectedColor}\n`;
      textMessage += `   • Qty: ${item.quantity}\n`;
      textMessage += `   • Price: ${formatNaira(item.product.price * item.quantity)}\n\n`;
    });

    textMessage += `*Subtotal:* ${formatNaira(cartSubtotal)}\n`;
    textMessage += `*Shipping Location:* Lagos, Nigeria\n`;
    textMessage += `\nPlease confirm availability and payment details. Thank you!`;

    const encoded = encodeURIComponent(textMessage);
    window.open(`https://wa.me/2348000000000?text=${encoded}`, "_blank");
  };

  const handleScrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      const offset = 80;
      const bodyRect = document.body.getBoundingClientRect().top;
      const elRect = el.getBoundingClientRect().top;
      const pos = elRect - bodyRect - offset;
      window.scrollTo({ top: pos, behavior: "smooth" });
    }
  };

  return (
    <div className="bg-[#080808] text-white min-h-screen relative font-sans">
      
      {/* 1. NAVIGATION BAR */}
      <Navbar 
        activeTab={activeTab} 
        setActiveTab={setActiveTab}
        cartCount={cart.reduce((sum, item) => sum + item.quantity, 0)}
        wishlistCount={wishlist.length}
        onOpenCart={() => setIsCartOpen(true)}
        onOpenWishlist={() => setIsWishlistOpen(true)}
        onOpenAIStylist={() => setIsAIStylistOpen(true)}
      />

      {/* 3. HERO SECTION */}
      <Hero 
        onExploreCatalog={() => handleScrollToSection("catalog")}
        onShopCollection={() => handleScrollToSection("categories")}
      />

      {/* 4. HAIR CATEGORIES CAROUSEL */}
      <Categories 
        onSelectCategory={(catName) => {
          setSelectedCategoryFromHome(catName);
        }}
      />

      {/* 5. PROMOTIONAL MID-PAGE SHIMMER BANNER */}
      <section className="py-12 relative bg-[#0a0a0a] overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div 
            initial={{ opacity: 0, scale: 0.98 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="relative rounded-3xl p-8 sm:p-12 overflow-hidden bg-gradient-to-r from-[#50038e] via-brand-purple to-brand-pink text-white flex flex-col md:flex-row items-center justify-between gap-6 shadow-[0_10px_35px_-10px_rgba(106,13,173,0.5)] border border-white/10"
          >
            {/* Ambient visual sparkles */}
            <div className="absolute inset-0 opacity-10 pointer-events-none" 
              style={{
                backgroundImage: `radial-gradient(circle, #ffffff 1.5px, transparent 1.5px)`,
                backgroundSize: "20px 20px"
              }}
            />
            
            {/* Shimmer light bar across */}
            <div className="absolute inset-y-0 -left-1/4 w-1/3 bg-gradient-to-r from-transparent via-white/10 to-transparent -skew-x-12 animate-shimmer" />

            <div className="space-y-3 text-left max-w-xl">
              <span className="px-3 py-1 bg-white/15 rounded-full text-[10px] tracking-widest font-bold uppercase border border-white/10">
                Exclusive Campaign
              </span>
              <h3 className="text-2xl sm:text-3.5xl font-display font-bold leading-tight">
                ✨ Enjoy 10% OFF Your First Order
              </h3>
              <p className="text-xs sm:text-sm text-white/80 font-light leading-relaxed">
                Unlock immediate savings on your absolute dream crown. Register your email to join the luxury lookbook list and apply your coupon.
              </p>
            </div>

            <button
              onClick={() => handleScrollToSection("catalog")}
              className="px-8 py-4 bg-white hover:bg-brand-light text-brand-purple hover:text-brand-pink font-semibold rounded-2xl text-xs sm:text-sm shadow-xl flex items-center gap-2 transform hover:scale-105 transition-all flex-shrink-0 cursor-pointer"
            >
              Shop Luxe Catalog
              <ChevronRight className="w-4 h-4" />
            </button>
          </motion.div>
        </div>
      </section>

      {/* 6. INTERACTIVE HAIR CATALOG */}
      <Catalog 
        onAddToCart={handleAddToCart}
        onAddToWishlist={handleAddToWishlist}
        wishlistIds={wishlist.map((item) => item.id)}
        selectedCategoryFromHome={selectedCategoryFromHome}
        setSelectedCategoryFromHome={setSelectedCategoryFromHome}
      />

      {/* 7. WHY CHOOSE US */}
      <WhyChooseUs />

      {/* 8. BEFORE & AFTER IMAGE COMPARISON */}
      <BeforeAfter />

      {/* 9. TESTIMONIALS CAROUSEL */}
      <Testimonials />

      {/* 10. INSTAGRAM LOOKBOOK GALLERY */}
      <InstagramGallery />

      {/* 11. FAQ ACCORDIONS */}
      <FAQ />

      {/* 12. CONTACT SHOWROOM & MAPS */}
      <Contact />

      {/* 13. LUXURIOUS FOOTER */}
      <Footer onScrollToSection={handleScrollToSection} />

      {/* 14. FLOATING AI CONSULTANT TRIGGER */}
      <button
        onClick={() => setIsAIStylistOpen(true)}
        className="fixed bottom-6 right-6 z-40 p-4.5 rounded-full bg-gradient-to-r from-brand-purple to-brand-pink text-white hover:opacity-95 shadow-[0_8px_30px_rgba(106,13,173,0.5)] border border-brand-lavender/30 transform hover:scale-110 active:scale-95 transition-all flex items-center justify-center cursor-pointer group"
        title="Consult AI Stylist"
      >
        <Sparkles className="w-6 h-6 text-brand-rose animate-spin group-hover:scale-110 transition-transform" style={{ animationDuration: "15s" }} />
        {/* Floating tooltip */}
        <span className="absolute right-16 px-3 py-1.5 rounded-xl bg-brand-dark border border-brand-pink/30 text-[10px] font-bold text-white tracking-wider uppercase whitespace-nowrap opacity-0 group-hover:opacity-100 transition-all shadow-lg">
          Consult AI Stylist 👑
        </span>
      </button>

      {/* 15. AI STYLIST DRAWER COMPONENT */}
      <AIStylist isOpen={isAIStylistOpen} onClose={() => setIsAIStylistOpen(false)} />

      {/* 16. SHOPPING BAG DRAWER MODAL */}
      <AnimatePresence>
        {isCartOpen && (
          <div className="fixed inset-0 z-50 flex justify-end pointer-events-none">
            {/* Drawer Overlay */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsCartOpen(false)}
              className="absolute inset-0 bg-black/70 pointer-events-auto cursor-pointer"
            />

            {/* Drawer Panel */}
            <motion.div
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", damping: 25, stiffness: 200 }}
              className="relative w-full max-w-md h-full bg-[#0d0d0d] border-l border-white/10 shadow-2xl flex flex-col pointer-events-auto z-10"
            >
              {/* Drawer Header */}
              <div className="p-6 border-b border-white/10 flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <ShoppingBag className="w-5 h-5 text-brand-pink" />
                  <h3 className="text-base font-semibold text-white">Your Shopping Bag ({cart.reduce((sum, item) => sum + item.quantity, 0)})</h3>
                </div>
                <button
                  onClick={() => setIsCartOpen(false)}
                  className="p-1.5 bg-white/5 hover:bg-white/10 border border-white/10 rounded-full text-white/70 hover:text-white transition-colors cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              {/* Drawer Cart Items */}
              <div className="flex-1 overflow-y-auto p-6 space-y-4">
                {cart.length === 0 ? (
                  <div className="h-full flex flex-col items-center justify-center text-center space-y-4">
                    <div className="p-4 rounded-full bg-white/5 border border-white/5">
                      <ShoppingBag className="w-8 h-8 text-white/30" />
                    </div>
                    <p className="text-sm text-white/50">Your luxury shopping bag is currently empty.</p>
                    <button
                      onClick={() => {
                        setIsCartOpen(false);
                        handleScrollToSection("catalog");
                      }}
                      className="px-6 py-2.5 bg-gradient-to-r from-brand-purple to-brand-pink text-white rounded-full text-xs font-semibold shadow-md cursor-pointer"
                    >
                      Browse Catalog
                    </button>
                  </div>
                ) : (
                  cart.map((item, index) => (
                    <div 
                      key={index} 
                      className="p-4 rounded-2xl bg-white/[0.03] border border-white/5 flex gap-4 relative group"
                    >
                      {/* Item Image */}
                      <div className="w-16 h-20 rounded-xl overflow-hidden flex-shrink-0 border border-white/10 bg-white/5">
                        <img 
                          src={item.product.image} 
                          alt={item.product.name} 
                          className="w-full h-full object-cover"
                          referrerPolicy="no-referrer"
                        />
                      </div>

                      {/* Item Info */}
                      <div className="flex-1 flex flex-col justify-between">
                        <div className="space-y-1 text-left">
                          <h4 className="text-xs font-display font-medium text-white line-clamp-1 pr-6">
                            {item.product.name}
                          </h4>
                          <p className="text-[10px] text-white/40 uppercase tracking-wider">
                            {item.selectedLength}" • {item.selectedDensity} • {item.selectedColor}
                          </p>
                        </div>

                        {/* Adjust quantities */}
                        <div className="flex items-center justify-between pt-2">
                          <div className="flex items-center gap-2 bg-white/5 border border-white/10 rounded-lg p-0.5">
                            <button
                              onClick={() => handleUpdateQuantity(index, -1)}
                              className="p-1 text-white/60 hover:text-white hover:bg-white/5 rounded transition-all cursor-pointer"
                            >
                              <Minus className="w-3 h-3" />
                            </button>
                            <span className="text-xs font-mono font-semibold px-1 text-white">{item.quantity}</span>
                            <button
                              onClick={() => handleUpdateQuantity(index, 1)}
                              className="p-1 text-white/60 hover:text-white hover:bg-white/5 rounded transition-all cursor-pointer"
                            >
                              <Plus className="w-3 h-3" />
                            </button>
                          </div>
                          <span className="text-xs font-mono font-semibold text-brand-pink">
                            {formatNaira(item.product.price * item.quantity)}
                          </span>
                        </div>
                      </div>

                      {/* Remove Button */}
                      <button
                        onClick={() => handleRemoveFromCart(index)}
                        className="absolute top-4 right-4 text-white/30 hover:text-brand-pink p-1 rounded-md opacity-0 group-hover:opacity-100 transition-opacity cursor-pointer"
                        title="Remove style"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  ))
                )}
              </div>

              {/* Drawer Cart Footer Checkout summary */}
              {cart.length > 0 && (
                <div className="p-6 border-t border-white/10 bg-brand-dark space-y-4">
                  <div className="flex items-center justify-between">
                    <span className="text-xs text-white/50 tracking-wider uppercase">Estimated Subtotal</span>
                    <span className="text-lg font-bold text-white font-mono">{formatNaira(cartSubtotal)}</span>
                  </div>

                  <p className="text-[10px] text-white/45 leading-relaxed text-left">
                    *Upon clicking Checkout, your custom wig choices will be elegantly structured into a WhatsApp message directly connecting you with our Lekki showroom concierge for secure checkout.*
                  </p>

                  <div className="space-y-2">
                    <button
                      onClick={handleCheckoutWhatsApp}
                      className="w-full py-4 rounded-2xl bg-gradient-to-r from-brand-purple to-brand-pink hover:opacity-95 text-white font-semibold text-sm shadow-[0_5px_20px_rgba(106,13,173,0.3)] flex items-center justify-center gap-2 transform hover:scale-[1.01] transition-all cursor-pointer"
                    >
                      <MessageCircle className="w-4.5 h-4.5" />
                      Checkout on WhatsApp
                    </button>
                    <button
                      onClick={() => setIsCartOpen(false)}
                      className="w-full py-3 text-xs font-semibold text-white/60 hover:text-white transition-colors cursor-pointer"
                    >
                      Continue Styling Crown
                    </button>
                  </div>
                </div>
              )}
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* 17. WISHLIST DRAWER MODAL */}
      <AnimatePresence>
        {isWishlistOpen && (
          <div className="fixed inset-0 z-50 flex justify-end pointer-events-none">
            {/* Drawer Overlay */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsWishlistOpen(false)}
              className="absolute inset-0 bg-black/70 pointer-events-auto cursor-pointer"
            />

            {/* Drawer Panel */}
            <motion.div
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", damping: 25, stiffness: 200 }}
              className="relative w-full max-w-md h-full bg-[#0d0d0d] border-l border-white/10 shadow-2xl flex flex-col pointer-events-auto z-10"
            >
              {/* Drawer Header */}
              <div className="p-6 border-b border-white/10 flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <Heart className="w-5 h-5 text-brand-pink fill-brand-pink" />
                  <h3 className="text-base font-semibold text-white">Your Saved Styles ({wishlist.length})</h3>
                </div>
                <button
                  onClick={() => setIsWishlistOpen(false)}
                  className="p-1.5 bg-white/5 hover:bg-white/10 border border-white/10 rounded-full text-white/70 hover:text-white transition-colors cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              {/* Drawer Saved Styles Items */}
              <div className="flex-1 overflow-y-auto p-6 space-y-4">
                {wishlist.length === 0 ? (
                  <div className="h-full flex flex-col items-center justify-center text-center space-y-4">
                    <div className="p-4 rounded-full bg-white/5 border border-white/5">
                      <Heart className="w-8 h-8 text-white/30" />
                    </div>
                    <p className="text-sm text-white/50">You haven't saved any luxury styles yet.</p>
                    <button
                      onClick={() => {
                        setIsWishlistOpen(false);
                        handleScrollToSection("catalog");
                      }}
                      className="px-6 py-2.5 bg-gradient-to-r from-brand-purple to-brand-pink text-white rounded-full text-xs font-semibold shadow-md cursor-pointer"
                    >
                      Browse Catalog
                    </button>
                  </div>
                ) : (
                  wishlist.map((item) => (
                    <div 
                      key={item.id} 
                      className="p-4 rounded-2xl bg-white/[0.03] border border-white/5 flex gap-4 relative group"
                    >
                      {/* Item Image */}
                      <div className="w-16 h-20 rounded-xl overflow-hidden flex-shrink-0 border border-white/10 bg-white/5">
                        <img 
                          src={item.image} 
                          alt={item.name} 
                          className="w-full h-full object-cover"
                          referrerPolicy="no-referrer"
                        />
                      </div>

                      {/* Item Info */}
                      <div className="flex-1 flex flex-col justify-between text-left">
                        <div className="space-y-1">
                          <h4 className="text-xs font-display font-medium text-white line-clamp-1 pr-6">
                            {item.name}
                          </h4>
                          <p className="text-[10px] text-white/40 uppercase tracking-wider">
                            {item.texture} • {item.length}" Base length
                          </p>
                        </div>

                        <div className="flex items-center justify-between pt-2">
                          <span className="text-xs font-mono font-semibold text-white">
                            {formatNaira(item.price)}
                          </span>

                          <button
                            onClick={() => {
                              handleAddToCart(item, item.length, item.color, item.density);
                              setIsWishlistOpen(false);
                            }}
                            className="px-3 py-1.5 bg-brand-pink rounded-lg text-[10px] font-bold text-white tracking-wider uppercase transition-all transform hover:scale-105 cursor-pointer"
                          >
                            Customise
                          </button>
                        </div>
                      </div>

                      {/* Remove Button */}
                      <button
                        onClick={() => handleAddToWishlist(item)}
                        className="absolute top-4 right-4 text-white/30 hover:text-brand-pink p-1 rounded-md opacity-0 group-hover:opacity-100 transition-opacity cursor-pointer"
                        title="Remove style"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  ))
                )}
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

    </div>
  );
}
