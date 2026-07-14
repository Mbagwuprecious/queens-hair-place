import React, { useState, useEffect } from "react";
import { 
  Filter, 
  Search, 
  Heart, 
  ShoppingBag, 
  Star, 
  SlidersHorizontal, 
  X, 
  Eye, 
  Check, 
  RefreshCw,
  ShoppingBagIcon
} from "lucide-react";
import { PRODUCTS } from "../data";
import { HairProduct } from "../types";
import { motion, AnimatePresence } from "motion/react";

interface CatalogProps {
  onAddToCart: (product: HairProduct, length: number, color: string, density: string) => void;
  onAddToWishlist: (product: HairProduct) => void;
  wishlistIds: string[];
  selectedCategoryFromHome: string | null;
  setSelectedCategoryFromHome: (cat: string | null) => void;
}

export default function Catalog({
  onAddToCart,
  onAddToWishlist,
  wishlistIds,
  selectedCategoryFromHome,
  setSelectedCategoryFromHome
}: CatalogProps) {
  // Catalog States
  const [searchQuery, setSearchQuery] = useState("");
  const [activeCollectionTab, setActiveCollectionTab] = useState<string>("All");
  
  // Filter States
  const [selectedCategory, setSelectedCategory] = useState<string>("");
  const [selectedTexture, setSelectedTexture] = useState<string>("");
  const [selectedLength, setSelectedLength] = useState<number | null>(null);
  const [selectedDensity, setSelectedDensity] = useState<string>("");
  const [selectedColor, setSelectedColor] = useState<string>("");
  const [maxPrice, setMaxPrice] = useState<number>(550000);
  const [selectedStock, setSelectedStock] = useState<string>("");
  const [showFiltersMobile, setShowFiltersMobile] = useState(false);

  // Quick View Modal State
  const [quickViewProduct, setQuickViewProduct] = useState<HairProduct | null>(null);
  const [qvLength, setQvLength] = useState<number>(24);
  const [qvDensity, setQvDensity] = useState<string>("250%");
  const [qvColor, setQvColor] = useState<string>("Natural Black");

  // Sync category selection from Home Categories carousel
  useEffect(() => {
    if (selectedCategoryFromHome) {
      setSelectedCategory(selectedCategoryFromHome);
      // scroll to catalog
      const element = document.getElementById("catalog");
      if (element) {
        element.scrollIntoView({ behavior: "smooth", block: "start" });
      }
      setSelectedCategoryFromHome(null);
    }
  }, [selectedCategoryFromHome, setSelectedCategoryFromHome]);

  // Set default specifications when quick-view opens
  useEffect(() => {
    if (quickViewProduct) {
      setQvLength(quickViewProduct.length);
      setQvDensity(quickViewProduct.density);
      setQvColor(quickViewProduct.color);
    }
  }, [quickViewProduct]);

  // Unique lists for filters
  const categoriesList = ["Bone Straight", "Deep Wave", "Water Wave", "Curly", "Jerry Curl", "Bob Wig", "Pixie Wig", "Luxury Collection"];
  const texturesList = ["Straight", "Deep Wave", "Water Wave", "Curly", "Jerry Curly"];
  const lengthsList = [8, 12, 18, 20, 22, 24, 28, 30];
  const densitiesList = ["180%", "250%"];
  const colorsList = ["Natural Black", "Piano Highlight", "Honey Blonde", "Burgundy"];

  // Reset Filters
  const handleResetFilters = () => {
    setSearchQuery("");
    setSelectedCategory("");
    setSelectedTexture("");
    setSelectedLength(null);
    setSelectedDensity("");
    setSelectedColor("");
    setMaxPrice(550000);
    setSelectedStock("");
    setActiveCollectionTab("All");
  };

  // Filter products logic
  const filteredProducts = PRODUCTS.filter((product) => {
    // 1. Search Query
    if (searchQuery) {
      const query = searchQuery.toLowerCase();
      const matchesName = product.name.toLowerCase().includes(query);
      const matchesDesc = product.description.toLowerCase().includes(query);
      if (!matchesName && !matchesDesc) return false;
    }

    // 2. Collection Tab (Best Sellers, Luxury, etc.)
    if (activeCollectionTab === "New Arrivals" && !product.isNew) return false;
    if (activeCollectionTab === "Trending Styles" && !product.isTrending) return false;
    if (activeCollectionTab === "Luxury Collection" && !product.isLuxury) return false;
    if (activeCollectionTab === "Best Sellers" && !product.isBestSeller) return false;

    // 3. Category Filter
    if (selectedCategory && product.category !== selectedCategory) return false;

    // 4. Texture Filter
    if (selectedTexture && product.texture !== selectedTexture) return false;

    // 5. Length Filter
    if (selectedLength && product.length !== selectedLength) return false;

    // 6. Density Filter
    if (selectedDensity && product.density !== selectedDensity) return false;

    // 7. Color Filter
    if (selectedColor && product.color !== selectedColor) return false;

    // 8. Max Price Filter
    if (product.price > maxPrice) return false;

    // 9. Stock / Availability Filter
    if (selectedStock && product.availability !== selectedStock) return false;

    return true;
  });

  // Formatting currency (Naira)
  const formatNaira = (amount: number) => {
    return new Intl.NumberFormat("en-NG", {
      style: "currency",
      currency: "NGN",
      maximumFractionDigits: 0
    }).format(amount);
  };

  return (
    <section 
      id="catalog" 
      className="py-24 relative bg-[#F8F8F8] border-t border-black/5"
    >
      {/* Visual background details */}
      <div className="absolute top-1/4 left-0 w-[300px] h-[300px] bg-brand-purple/5 rounded-full blur-[100px] pointer-events-none" />
      <div className="absolute bottom-1/4 right-0 w-[300px] h-[300px] bg-brand-pink/5 rounded-full blur-[100px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center space-y-4 mb-16">
          <span className="text-xs uppercase font-semibold tracking-wider text-brand-purple bg-brand-purple/5 px-3.5 py-1.5 rounded-full border border-brand-purple/10">
            Premium Inventory
          </span>
          <h2 className="text-3xl sm:text-5xl font-serif font-bold text-[#1C1C1C]">
            The Interactive Catalog
          </h2>
          <p className="text-sm sm:text-base text-[#1C1C1C]/75 max-w-2xl mx-auto font-light leading-relaxed">
            Sift through the finest donor hair on the market. Select your length, customize your density, and secure a spectacular melt.
          </p>
        </div>

        {/* Featured Collections Tab Panel */}
        <div className="flex justify-center mb-12">
          <div className="inline-flex flex-wrap items-center justify-center gap-2 p-1.5 bg-black/5 rounded-2xl border border-black/5 max-w-full">
            {["All", "New Arrivals", "Trending Styles", "Best Sellers", "Luxury Collection"].map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveCollectionTab(tab)}
                className={`px-5 py-2.5 rounded-xl text-xs sm:text-sm font-semibold transition-all duration-300 cursor-pointer ${
                  activeCollectionTab === tab
                    ? "bg-gradient-to-r from-brand-purple to-brand-pink text-white shadow-md"
                    : "text-[#1C1C1C]/65 hover:text-[#1C1C1C] hover:bg-black/5"
                }`}
              >
                {tab}
              </button>
            ))}
          </div>
        </div>

        {/* Search, Filter Toggle & Clear row */}
        <div className="flex flex-col md:flex-row gap-4 items-center justify-between mb-8 pb-6 border-b border-black/5">
          {/* Search bar */}
          <div className="relative w-full md:w-96 flex items-center bg-black/5 rounded-2xl border border-black/5 focus-within:border-brand-purple/40 transition-all px-4 py-3">
            <Search className="w-4.5 h-4.5 text-[#1C1C1C]/40 mr-3" />
            <input
              id="catalog-search-input"
              type="text"
              placeholder="Search by hair style, texture, wig name..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="bg-transparent text-sm text-[#1C1C1C] focus:outline-none w-full"
            />
            {searchQuery && (
              <button 
                onClick={() => setSearchQuery("")}
                className="p-1 rounded-full text-[#1C1C1C]/50 hover:text-[#1C1C1C]"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            )}
          </div>

          {/* Action buttons */}
          <div className="flex items-center gap-3 w-full md:w-auto justify-end">
            <button
              onClick={() => setShowFiltersMobile(!showFiltersMobile)}
              className="lg:hidden flex items-center justify-center gap-2 px-5 py-3 w-full sm:w-auto rounded-2xl bg-black/5 border border-black/5 hover:bg-black/10 text-[#1C1C1C] text-sm font-semibold transition-colors cursor-pointer"
            >
              <SlidersHorizontal className="w-4 h-4 text-brand-purple" />
              Filters
            </button>

            <button
              onClick={handleResetFilters}
              className="flex items-center justify-center gap-2 px-5 py-3 w-full sm:w-auto rounded-2xl bg-black/5 border border-black/5 hover:bg-brand-pink/5 hover:border-brand-pink/10 text-[#1C1C1C]/80 hover:text-[#1C1C1C] text-sm font-semibold transition-colors cursor-pointer"
            >
              <RefreshCw className="w-4 h-4 text-brand-purple" />
              Reset
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          
          {/* Left Column: Sidebar Filters (Desktop) */}
          <aside className="hidden lg:block space-y-6">
            <div className="p-6 rounded-3xl glass border border-black/5 bg-white/50 backdrop-blur-md shadow-xs space-y-6 sticky top-24">
              <div className="flex items-center gap-2 pb-4 border-b border-black/5">
                <Filter className="w-4.5 h-4.5 text-brand-purple" />
                <h3 className="text-base font-bold tracking-wide text-[#1C1C1C]">Refine Styles</h3>
              </div>

              {/* Category Filter */}
              <div className="space-y-2">
                <label className="text-xs font-semibold text-[#1C1C1C]/60 uppercase tracking-widest">Wig Collection</label>
                <select
                  value={selectedCategory}
                  onChange={(e) => setSelectedCategory(e.target.value)}
                  className="w-full bg-white border border-black/10 rounded-xl px-3 py-2.5 text-xs text-[#1C1C1C]/80 focus:outline-none focus:border-brand-purple/50 cursor-pointer"
                >
                  <option value="">All Categories</option>
                  {categoriesList.map((cat) => (
                    <option key={cat} value={cat}>{cat}</option>
                  ))}
                </select>
              </div>

              {/* Texture Filter */}
              <div className="space-y-2">
                <label className="text-xs font-semibold text-[#1C1C1C]/60 uppercase tracking-widest">Texture</label>
                <select
                  value={selectedTexture}
                  onChange={(e) => setSelectedTexture(e.target.value)}
                  className="w-full bg-white border border-black/10 rounded-xl px-3 py-2.5 text-xs text-[#1C1C1C]/80 focus:outline-none focus:border-brand-purple/50 cursor-pointer"
                >
                  <option value="">All Textures</option>
                  {texturesList.map((tex) => (
                    <option key={tex} value={tex}>{tex}</option>
                  ))}
                </select>
              </div>

              {/* Length Filter */}
              <div className="space-y-2">
                <label className="text-xs font-semibold text-[#1C1C1C]/60 uppercase tracking-widest block">Length (Inches)</label>
                <div className="flex flex-wrap gap-2">
                  <button
                    onClick={() => setSelectedLength(null)}
                    className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors cursor-pointer ${
                      selectedLength === null
                        ? "bg-brand-pink text-white"
                        : "bg-black/5 text-[#1C1C1C]/70 hover:bg-black/10"
                    }`}
                  >
                    All
                  </button>
                  {lengthsList.map((len) => (
                    <button
                      key={len}
                      onClick={() => setSelectedLength(len)}
                      className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors cursor-pointer ${
                        selectedLength === len
                          ? "bg-brand-pink text-white"
                          : "bg-black/5 text-[#1C1C1C]/70 hover:bg-black/10"
                      }`}
                    >
                      {len}"
                    </button>
                  ))}
                </div>
              </div>

              {/* Density Filter */}
              <div className="space-y-2">
                <label className="text-xs font-semibold text-[#1C1C1C]/60 uppercase tracking-widest">Density</label>
                <div className="flex gap-2">
                  {["", ...densitiesList].map((dens) => (
                    <button
                      key={dens}
                      onClick={() => setSelectedDensity(dens)}
                      className={`flex-1 py-2 text-center rounded-xl text-xs font-semibold border transition-all cursor-pointer ${
                        selectedDensity === dens
                          ? "bg-brand-purple/15 border-brand-pink text-brand-purple"
                          : "bg-black/5 border-black/5 text-[#1C1C1C]/60 hover:bg-black/10"
                      }`}
                    >
                      {dens === "" ? "All" : dens}
                    </button>
                  ))}
                </div>
              </div>

              {/* Color Filter */}
              <div className="space-y-2">
                <label className="text-xs font-semibold text-[#1C1C1C]/60 uppercase tracking-widest">Luxe Color</label>
                <select
                  value={selectedColor}
                  onChange={(e) => setSelectedColor(e.target.value)}
                  className="w-full bg-white border border-black/10 rounded-xl px-3 py-2.5 text-xs text-[#1C1C1C]/80 focus:outline-none focus:border-brand-purple/50 cursor-pointer"
                >
                  <option value="">All Colors</option>
                  {colorsList.map((col) => (
                    <option key={col} value={col}>{col}</option>
                  ))}
                </select>
              </div>

              {/* Price Filter Slider */}
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <label className="text-xs font-semibold text-[#1C1C1C]/60 uppercase tracking-widest">Max Price</label>
                  <span className="text-xs font-mono text-brand-pink font-semibold">{formatNaira(maxPrice)}</span>
                </div>
                <input
                  type="range"
                  min="100000"
                  max="550000"
                  step="10000"
                  value={maxPrice}
                  onChange={(e) => setMaxPrice(Number(e.target.value))}
                  className="w-full accent-brand-pink h-1 rounded-lg bg-black/10 appearance-none cursor-pointer"
                />
                <div className="flex justify-between text-[10px] text-[#1C1C1C]/40 font-mono">
                  <span>₦100,000</span>
                  <span>₦550,000</span>
                </div>
              </div>

              {/* Availability Filter */}
              <div className="space-y-2">
                <label className="text-xs font-semibold text-[#1C1C1C]/60 uppercase tracking-widest">Availability</label>
                <div className="flex flex-col gap-1.5">
                  {["", "In Stock", "Low Stock"].map((stock) => (
                    <button
                      key={stock}
                      onClick={() => setSelectedStock(stock)}
                      className={`text-left px-3 py-2 rounded-xl text-xs transition-colors cursor-pointer flex items-center justify-between ${
                        selectedStock === stock
                          ? "bg-brand-pink/15 text-brand-pink font-semibold"
                          : "text-[#1C1C1C]/65 hover:bg-black/5"
                      }`}
                    >
                      <span>{stock === "" ? "Any Availability" : stock}</span>
                      {selectedStock === stock && <Check className="w-3.5 h-3.5 text-brand-pink" />}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </aside>

          {/* Right Column: Catalog Grid */}
          <div className="lg:col-span-3">
            <AnimatePresence mode="popLayout">
              {filteredProducts.length === 0 ? (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="flex flex-col items-center justify-center text-center py-24 glass rounded-3xl border border-black/5 p-8"
                >
                  <div className="w-16 h-16 rounded-full bg-brand-purple/10 flex items-center justify-center mb-4">
                    <X className="w-6 h-6 text-brand-pink" />
                  </div>
                  <h3 className="text-xl font-serif font-bold text-[#1C1C1C]">No Styles Found</h3>
                  <p className="text-xs text-[#1C1C1C]/50 max-w-sm mt-2">
                    We couldn't find any products matching your specific combination of filters. Please adjust your criteria or hit reset.
                  </p>
                  <button
                    onClick={handleResetFilters}
                    className="mt-6 px-6 py-2.5 bg-brand-purple/10 hover:bg-brand-purple/20 border border-brand-purple/20 text-brand-purple rounded-full text-xs font-semibold transition-all cursor-pointer"
                  >
                    Clear All Filters
                  </button>
                </motion.div>
              ) : (
                <motion.div 
                  layout
                  className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6 sm:gap-8"
                >
                  {filteredProducts.map((product) => {
                    const isWishlisted = wishlistIds.includes(product.id);
                    return (
                      <motion.div
                        layout
                        key={product.id}
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true, margin: "-100px" }}
                        transition={{ duration: 0.4 }}
                        className="group relative flex flex-col rounded-3xl glass-card transition-all duration-500 hover:-translate-y-2 overflow-hidden"
                      >
                        {/* Tags over Image */}
                        <div className="absolute top-4 left-4 z-20 flex flex-col gap-1.5">
                          {product.isNew && (
                            <span className="px-3 py-1 text-[9px] uppercase font-bold tracking-widest bg-brand-pink text-white rounded-full shadow-lg">
                              New
                            </span>
                          )}
                          {product.isBestSeller && (
                            <span className="px-3 py-1 text-[9px] uppercase font-bold tracking-widest bg-brand-purple text-white rounded-full shadow-lg">
                              Best Seller
                            </span>
                          )}
                          {product.isLuxury && (
                            <span className="px-3 py-1 text-[9px] uppercase font-bold tracking-widest bg-gradient-to-r from-yellow-500 to-amber-600 text-white rounded-full shadow-lg">
                              Luxe
                            </span>
                          )}
                        </div>

                        {/* Wishlist Button */}
                        <button
                          onClick={() => onAddToWishlist(product)}
                          className={`absolute top-4 right-4 z-20 p-2.5 rounded-full backdrop-blur-md border cursor-pointer transition-all ${
                            isWishlisted 
                              ? "bg-brand-pink border-brand-pink text-white scale-110" 
                              : "bg-white/80 border-black/5 text-[#1C1C1C]/70 hover:text-brand-pink hover:bg-white"
                          }`}
                          title="Save to Wishlist"
                        >
                          <Heart className={`w-4 h-4 ${isWishlisted ? "fill-white" : ""}`} />
                        </button>

                        {/* Image Container */}
                        <div className="relative aspect-[4/5] overflow-hidden bg-black/5">
                          {/* Inner soft glow on hover */}
                          <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity z-10" />
                          
                          <img
                            src={product.image}
                            alt={product.name}
                            className="w-full h-full object-cover scale-100 group-hover:scale-105 transition-transform duration-700 ease-out"
                            loading="lazy"
                            referrerPolicy="no-referrer"
                          />

                          {/* Catalog Card Hover Controls */}
                          <div className="absolute bottom-4 inset-x-4 z-20 flex gap-2 translate-y-12 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-300">
                            <button
                              onClick={() => setQuickViewProduct(product)}
                              className="flex-1 py-3 bg-white/90 border border-black/5 rounded-2xl text-[11px] font-semibold text-[#1C1C1C] hover:bg-white transition-all flex items-center justify-center gap-1.5 shadow-lg cursor-pointer"
                            >
                              <Eye className="w-3.5 h-3.5 text-brand-purple" />
                              Specs & Options
                            </button>
                          </div>
                        </div>

                        {/* Product info details */}
                        <div className="p-5 flex-1 flex flex-col justify-between space-y-4">
                          <div className="space-y-2">
                            <div className="flex items-center justify-between">
                              <span className="text-[10px] text-[#1C1C1C]/60 tracking-wider uppercase font-medium">
                                {product.texture} • {product.length}"
                              </span>
                              <div className="flex items-center gap-1 text-xs text-amber-500 font-bold">
                                <Star className="w-3 h-3 fill-amber-500 text-amber-500" />
                                {product.rating}
                              </div>
                            </div>
                            <h4 className="text-sm font-serif font-semibold text-[#1C1C1C] group-hover:text-brand-pink transition-colors line-clamp-2">
                              {product.name}
                            </h4>
                          </div>

                          <div className="pt-2 border-t border-black/5 flex items-center justify-between">
                            <div className="flex flex-col">
                              <span className="text-[10px] text-[#1C1C1C]/50 tracking-wider uppercase">Luxe Price</span>
                              <span className="text-base font-bold text-[#1C1C1C] font-mono">{formatNaira(product.price)}</span>
                            </div>

                            {/* Direct Add to Bag button */}
                            <button
                              onClick={() => onAddToCart(product, product.length, product.color, product.density)}
                              className="p-3 bg-brand-purple/10 hover:bg-brand-purple hover:text-white border border-brand-purple/20 hover:border-brand-purple rounded-2xl text-brand-purple transition-all cursor-pointer shadow-xs"
                              title="Add to Shopping Bag"
                            >
                              <ShoppingBag className="w-4 h-4" />
                            </button>
                          </div>
                        </div>
                      </motion.div>
                    );
                  })}
                </motion.div>
              )}
            </AnimatePresence>
          </div>

        </div>

      </div>

      {/* QUICK VIEW DETAILS MODAL */}
      <AnimatePresence>
        {quickViewProduct && (
          <div className="fixed inset-0 z-50 flex items-center justify-center px-4">
            {/* Modal overlay background */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setQuickViewProduct(null)}
              className="absolute inset-0 bg-black/70 backdrop-blur-xs"
            />

            {/* Modal Glass panel */}
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              className="relative w-full max-w-4xl max-h-[90vh] overflow-y-auto bg-white rounded-[32px] border border-black/5 shadow-2xl p-6 md:p-8 z-10 text-[#1C1C1C]"
            >
              {/* Close Button */}
              <button
                onClick={() => setQuickViewProduct(null)}
                className="absolute top-6 right-6 p-2 bg-black/5 hover:bg-black/10 border border-black/5 rounded-full text-[#1C1C1C]/80 hover:text-[#1C1C1C] transition-all cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>

              <div className="grid grid-cols-1 md:grid-cols-12 gap-8 pt-4">
                
                {/* Modal Left Image */}
                <div className="md:col-span-5 relative aspect-square md:aspect-[4/5] rounded-2xl overflow-hidden border border-black/5 bg-black/5">
                  <img
                    src={quickViewProduct.image}
                    alt={quickViewProduct.name}
                    className="w-full h-full object-cover"
                    referrerPolicy="no-referrer"
                  />
                  
                  <div className="absolute bottom-4 left-4 p-3 rounded-xl bg-white/80 backdrop-blur-md border border-black/5 text-[10px] text-[#1C1C1C] font-semibold uppercase shadow-xs">
                    HD Transparent Lace Cut
                  </div>
                </div>

                {/* Modal Right Options */}
                <div className="md:col-span-7 flex flex-col justify-between space-y-6">
                  <div className="space-y-4 text-left">
                    <span className="px-3 py-1 bg-brand-pink/15 text-brand-pink text-[10px] uppercase font-bold tracking-widest rounded-full border border-brand-pink/15">
                      {quickViewProduct.category}
                    </span>
                    <h3 className="text-xl sm:text-2xl font-serif font-bold text-[#1C1C1C]">
                      {quickViewProduct.name}
                    </h3>

                    {/* Rating row */}
                    <div className="flex items-center gap-3 text-left">
                      <div className="flex items-center text-amber-500">
                        {[...Array(5)].map((_, i) => (
                          <Star 
                            key={i} 
                            className={`w-4 h-4 ${i < Math.floor(quickViewProduct.rating) ? "fill-amber-500 text-amber-500" : "text-black/15"}`} 
                          />
                        ))}
                      </div>
                      <span className="text-xs text-black/50">({quickViewProduct.reviewsCount} Customer reviews)</span>
                    </div>

                    <p className="text-sm text-[#1C1C1C]/75 leading-relaxed font-light">
                      {quickViewProduct.description}
                    </p>

                    <div className="border-t border-b border-black/5 py-4 space-y-4 text-left">
                      
                      {/* Customize Length */}
                      <div className="space-y-2">
                        <span className="text-[10px] uppercase font-semibold text-[#1C1C1C]/60 tracking-wider">Select Length (Inches)</span>
                        <div className="flex flex-wrap gap-2">
                          {[12, 18, 24, 28, 30].map((len) => (
                            <button
                              key={len}
                              onClick={() => setQvLength(len)}
                              className={`px-4 py-2 rounded-xl text-xs font-semibold border transition-all cursor-pointer ${
                                qvLength === len
                                  ? "bg-brand-pink border-brand-pink text-white shadow-md scale-105"
                                  : "bg-black/5 border-black/5 text-[#1C1C1C]/70 hover:bg-black/10"
                              }`}
                            >
                              {len}" {len <= 14 ? "(Bob)" : len <= 22 ? "(Mid)" : "(Glamour)"}
                            </button>
                          ))}
                        </div>
                      </div>

                      {/* Customize Density */}
                      <div className="space-y-2">
                        <span className="text-[10px] uppercase font-semibold text-[#1C1C1C]/60 tracking-wider">Select Density (Volume)</span>
                        <div className="flex gap-2 max-w-xs">
                          {["180% (Natural)", "250% (Thick)"].map((dens) => {
                            const val = dens.split(" ")[0];
                            return (
                              <button
                                key={val}
                                onClick={() => setQvDensity(val)}
                                className={`flex-1 py-2 rounded-xl text-xs font-semibold border transition-all cursor-pointer ${
                                  qvDensity === val
                                    ? "bg-brand-purple border-brand-purple text-white shadow-md"
                                    : "bg-black/5 border-black/5 text-[#1C1C1C]/60 hover:bg-black/10"
                                }`}
                              >
                                {dens}
                              </button>
                            );
                          })}
                        </div>
                      </div>

                      {/* Customize Color */}
                      <div className="space-y-2">
                        <span className="text-[10px] uppercase font-semibold text-[#1C1C1C]/60 tracking-wider">Select Color Tone</span>
                        <div className="flex flex-wrap gap-2">
                          {colorsList.map((col) => (
                            <button
                              key={col}
                              onClick={() => setQvColor(col)}
                              className={`px-3 py-1.5 rounded-xl text-xs font-semibold border transition-all cursor-pointer ${
                                qvColor === col
                                  ? "bg-brand-purple/10 border-brand-purple text-brand-purple"
                                  : "bg-black/5 border-black/5 text-[#1C1C1C]/70 hover:bg-black/10"
                              }`}
                            >
                              {col}
                            </button>
                          ))}
                        </div>
                      </div>

                    </div>
                  </div>

                  {/* Add to Cart Footer Area */}
                  <div className="flex flex-wrap items-center justify-between gap-4 pt-4 border-t border-black/5">
                    <div className="flex flex-col text-left">
                      <span className="text-[10px] text-[#1C1C1C]/50 uppercase tracking-widest">Customized Price</span>
                      <span className="text-2xl font-bold text-[#1C1C1C] font-mono">
                        {formatNaira(
                          quickViewProduct.price + 
                          (qvLength - quickViewProduct.length) * 12000 + 
                          (qvDensity === "250%" ? 45000 : 0)
                        )}
                      </span>
                    </div>

                    <button
                      onClick={() => {
                        onAddToCart(quickViewProduct, qvLength, qvColor, qvDensity);
                        setQuickViewProduct(null);
                      }}
                      className="px-8 py-3.5 rounded-2xl bg-gradient-to-r from-brand-purple to-brand-pink hover:opacity-95 text-white font-semibold text-sm shadow-[0_5px_20px_rgba(106,13,173,0.3)] flex items-center gap-2 transform hover:scale-[1.02] transition-all cursor-pointer animate-none"
                    >
                      <ShoppingBagIcon className="w-4 h-4 text-white" />
                      Add Customized Wig to Bag
                    </button>
                  </div>
                </div>

              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* MOBILE FILTERS BOTTOM DRAWER */}
      <AnimatePresence>
        {showFiltersMobile && (
          <div className="fixed inset-0 z-50 lg:hidden">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setShowFiltersMobile(false)}
              className="absolute inset-0 bg-black/70"
            />
            
            <motion.div
              initial={{ y: "100%" }}
              animate={{ y: 0 }}
              exit={{ y: "100%" }}
              transition={{ type: "spring", damping: 25, stiffness: 200 }}
              className="absolute bottom-0 left-0 right-0 max-h-[85vh] overflow-y-auto bg-white rounded-t-[32px] border-t border-black/5 p-6 space-y-6 text-[#1C1C1C]"
            >
              <div className="flex items-center justify-between pb-4 border-b border-black/5">
                <div className="flex items-center gap-2">
                  <SlidersHorizontal className="w-5 h-5 text-brand-purple" />
                  <h3 className="text-base font-bold text-[#1C1C1C]">Filter Collections</h3>
                </div>
                <button
                  onClick={() => setShowFiltersMobile(false)}
                  className="p-1.5 bg-black/5 rounded-full text-[#1C1C1C]/75 cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              {/* Mobile Category Select */}
              <div className="space-y-2 text-left">
                <label className="text-xs font-semibold text-[#1C1C1C]/60 uppercase tracking-widest">Wig Collection</label>
                <select
                  value={selectedCategory}
                  onChange={(e) => setSelectedCategory(e.target.value)}
                  className="w-full bg-[#F8F8F8] border border-black/10 rounded-xl px-3 py-3 text-sm text-[#1C1C1C]/80 focus:outline-none focus:border-brand-purple/50 cursor-pointer"
                >
                  <option value="">All Categories</option>
                  {categoriesList.map((cat) => (
                    <option key={cat} value={cat}>{cat}</option>
                  ))}
                </select>
              </div>

              {/* Mobile Texture Select */}
              <div className="space-y-2 text-left">
                <label className="text-xs font-semibold text-[#1C1C1C]/60 uppercase tracking-widest">Texture</label>
                <select
                  value={selectedTexture}
                  onChange={(e) => setSelectedTexture(e.target.value)}
                  className="w-full bg-[#F8F8F8] border border-black/10 rounded-xl px-3 py-3 text-sm text-[#1C1C1C]/80 focus:outline-none focus:border-brand-purple/50 cursor-pointer"
                >
                  <option value="">All Textures</option>
                  {texturesList.map((tex) => (
                    <option key={tex} value={tex}>{tex}</option>
                  ))}
                </select>
              </div>

              {/* Mobile Length Choose */}
              <div className="space-y-2 text-left">
                <label className="text-xs font-semibold text-[#1C1C1C]/60 uppercase tracking-widest block">Length (Inches)</label>
                <div className="flex flex-wrap gap-2">
                  <button
                    onClick={() => setSelectedLength(null)}
                    className={`px-3.5 py-2 rounded-xl text-xs font-semibold transition-colors cursor-pointer ${
                      selectedLength === null
                        ? "bg-brand-pink text-white"
                        : "bg-black/5 text-[#1C1C1C]/70"
                    }`}
                  >
                    All
                  </button>
                  {lengthsList.map((len) => (
                    <button
                      key={len}
                      onClick={() => setSelectedLength(len)}
                      className={`px-3.5 py-2 rounded-xl text-xs font-semibold transition-colors cursor-pointer ${
                        selectedLength === len
                          ? "bg-brand-pink text-white"
                          : "bg-black/5 text-[#1C1C1C]/70"
                      }`}
                    >
                      {len}"
                    </button>
                  ))}
                </div>
              </div>

              {/* Mobile Density Choice */}
              <div className="space-y-2 text-left">
                <label className="text-xs font-semibold text-[#1C1C1C]/60 uppercase tracking-widest">Density</label>
                <div className="flex gap-2">
                  {["", ...densitiesList].map((dens) => (
                    <button
                      key={dens}
                      onClick={() => setSelectedDensity(dens)}
                      className={`flex-1 py-2.5 text-center rounded-xl text-xs font-semibold border transition-all cursor-pointer ${
                        selectedDensity === dens
                          ? "bg-brand-purple border-brand-purple text-white"
                          : "bg-black/5 border-black/5 text-[#1C1C1C]/60"
                      }`}
                    >
                      {dens === "" ? "All" : dens}
                    </button>
                  ))}
                </div>
              </div>

              {/* Mobile Color Selection */}
              <div className="space-y-2 text-left">
                <label className="text-xs font-semibold text-[#1C1C1C]/60 uppercase tracking-widest">Color Tone</label>
                <select
                  value={selectedColor}
                  onChange={(e) => setSelectedColor(e.target.value)}
                  className="w-full bg-[#F8F8F8] border border-black/10 rounded-xl px-3 py-3 text-sm text-[#1C1C1C]/80 focus:outline-none focus:border-brand-purple/50 cursor-pointer"
                >
                  <option value="">All Colors</option>
                  {colorsList.map((col) => (
                    <option key={col} value={col}>{col}</option>
                  ))}
                </select>
              </div>

              {/* Mobile Price Slider */}
              <div className="space-y-3 text-left">
                <div className="flex items-center justify-between">
                  <label className="text-xs font-semibold text-[#1C1C1C]/60 uppercase tracking-widest">Max Price</label>
                  <span className="text-xs font-mono text-brand-pink font-semibold">{formatNaira(maxPrice)}</span>
                </div>
                <input
                  type="range"
                  min="100000"
                  max="550000"
                  step="10000"
                  value={maxPrice}
                  onChange={(e) => setMaxPrice(Number(e.target.value))}
                  className="w-full accent-brand-pink h-1 rounded-lg bg-black/10 appearance-none cursor-pointer"
                />
              </div>

              <div className="pt-4 flex gap-4">
                <button
                  onClick={() => {
                    handleResetFilters();
                    setShowFiltersMobile(false);
                  }}
                  className="flex-1 py-3 bg-black/5 border border-black/5 text-[#1C1C1C] rounded-xl text-xs font-semibold transition-colors cursor-pointer"
                >
                  Reset
                </button>
                <button
                  onClick={() => setShowFiltersMobile(false)}
                  className="flex-1 py-3 bg-gradient-to-r from-brand-purple to-brand-pink text-white rounded-xl text-xs font-semibold shadow-lg cursor-pointer"
                >
                  Apply ({filteredProducts.length})
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
}
