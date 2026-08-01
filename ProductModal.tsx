import React, { useState } from 'react';
import { Search, Filter, SlidersHorizontal, Sparkles, Coffee, Leaf, ChevronDown } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { ProductCard } from './ProductCard';
import { CategoryType } from '../types';

export const MenuPage: React.FC = () => {
  const { products, categories, activeCategory, setActiveCategory, searchQuery, setSearchQuery } = useApp();

  const [dietaryFilter, setDietaryFilter] = useState<'all' | 'vegetarian' | 'vegan'>('all');
  const [sortBy, setSortBy] = useState<'popular' | 'rating' | 'price_low' | 'price_high'>('popular');
  const [maxPrice, setMaxPrice] = useState<number>(20);

  // Filter logic
  let filtered = products.filter((p) => {
    // Category filter
    if (activeCategory !== 'all' && p.categoryId !== activeCategory) {
      return false;
    }

    // Search query filter
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      const matchesName = p.name.toLowerCase().includes(q);
      const matchesDesc = p.description.toLowerCase().includes(q);
      const matchesCat = p.categoryName.toLowerCase().includes(q);
      if (!matchesName && !matchesDesc && !matchesCat) return false;
    }

    // Dietary filter
    if (dietaryFilter === 'vegetarian' && !p.isVegetarian && !p.isVegan) return false;
    if (dietaryFilter === 'vegan' && !p.isVegan) return false;

    // Price filter
    if (p.price > maxPrice) return false;

    return true;
  });

  // Sorting
  filtered.sort((a, b) => {
    if (sortBy === 'rating') return b.rating - a.rating;
    if (sortBy === 'price_low') return a.price - b.price;
    if (sortBy === 'price_high') return b.price - a.price;
    // default popular
    return (b.reviewCount || 0) - (a.reviewCount || 0);
  });

  return (
    <div className="py-12 bg-stone-900 text-stone-100 min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        
        {/* Header Title */}
        <div className="text-center max-w-2xl mx-auto space-y-2">
          <span className="text-xs font-semibold text-amber-400 uppercase tracking-widest block">
            Handcrafted Menu
          </span>
          <h1 className="font-serif text-3xl sm:text-4xl font-bold text-stone-100">
            Artisanal Roasts, Pastries & Savories
          </h1>
          <p className="text-stone-400 text-xs sm:text-sm">
            Freshly brewed micro-lot espresso drinks, organic matcha, butter croissants, and gourmet panini.
          </p>
        </div>

        {/* Category Pill Tabs */}
        <div className="flex items-center justify-start sm:justify-center gap-2 overflow-x-auto pb-2 scrollbar-none">
          <button
            onClick={() => setActiveCategory('all')}
            className={`px-4 py-2 rounded-full text-xs font-semibold transition-all shrink-0 ${
              activeCategory === 'all'
                ? 'bg-amber-600 text-stone-950 shadow-md font-bold'
                : 'bg-stone-800 text-stone-300 hover:bg-stone-700'
            }`}
          >
            All Menu
          </button>
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setActiveCategory(cat.id)}
              className={`px-4 py-2 rounded-full text-xs font-semibold transition-all shrink-0 ${
                activeCategory === cat.id
                  ? 'bg-amber-600 text-stone-950 shadow-md font-bold'
                  : 'bg-stone-800 text-stone-300 hover:bg-stone-700'
              }`}
            >
              {cat.name}
            </button>
          ))}
        </div>

        {/* Filter Toolbar Bar */}
        <div className="p-4 rounded-2xl bg-stone-800/80 border border-stone-700/80 flex flex-col md:flex-row items-center justify-between gap-4 text-xs">
          {/* Search Input */}
          <div className="relative w-full md:w-80">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-stone-400" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search items..."
              className="w-full bg-stone-900 text-stone-100 text-xs pl-9 pr-3 py-2 rounded-xl border border-stone-700 focus:outline-none focus:border-amber-500"
            />
          </div>

          {/* Dietary Buttons */}
          <div className="flex items-center gap-2 w-full md:w-auto">
            <span className="text-stone-400 font-medium">Dietary:</span>
            <button
              onClick={() => setDietaryFilter('all')}
              className={`px-3 py-1.5 rounded-lg font-medium transition-colors ${
                dietaryFilter === 'all' ? 'bg-stone-700 text-amber-300' : 'text-stone-400 hover:text-stone-200'
              }`}
            >
              Any
            </button>
            <button
              onClick={() => setDietaryFilter('vegetarian')}
              className={`px-3 py-1.5 rounded-lg font-medium transition-colors flex items-center gap-1 ${
                dietaryFilter === 'vegetarian'
                  ? 'bg-emerald-950/80 text-emerald-300 border border-emerald-800'
                  : 'text-stone-400 hover:text-stone-200'
              }`}
            >
              <Leaf className="w-3 h-3 text-emerald-400" /> Vegetarian
            </button>
            <button
              onClick={() => setDietaryFilter('vegan')}
              className={`px-3 py-1.5 rounded-lg font-medium transition-colors flex items-center gap-1 ${
                dietaryFilter === 'vegan'
                  ? 'bg-emerald-950/80 text-emerald-300 border border-emerald-800'
                  : 'text-stone-400 hover:text-stone-200'
              }`}
            >
              <Leaf className="w-3 h-3 text-emerald-400" /> Vegan
            </button>
          </div>

          {/* Price & Sort Dropdown */}
          <div className="flex items-center gap-4 w-full md:w-auto justify-between md:justify-end">
            <div className="flex items-center gap-2">
              <span className="text-stone-400 font-medium">Max Price: ${maxPrice}</span>
              <input
                type="range"
                min={3}
                max={20}
                value={maxPrice}
                onChange={(e) => setMaxPrice(Number(e.target.value))}
                className="w-24 accent-amber-500 cursor-pointer"
              />
            </div>

            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as any)}
              className="bg-stone-900 border border-stone-700 rounded-xl px-3 py-2 text-stone-200 focus:outline-none focus:border-amber-500"
            >
              <option value="popular">Most Popular</option>
              <option value="rating">Highest Rated</option>
              <option value="price_low">Price: Low to High</option>
              <option value="price_high">Price: High to Low</option>
            </select>
          </div>
        </div>

        {/* Product Grid */}
        {filtered.length === 0 ? (
          <div className="py-20 text-center space-y-3 bg-stone-800/40 rounded-3xl border border-stone-800">
            <Coffee className="w-12 h-12 text-stone-600 mx-auto" />
            <h3 className="font-serif text-xl font-bold text-stone-300">No products matched your filter</h3>
            <p className="text-xs text-stone-500">Try adjusting your search keyword or clearing price filters.</p>
            <button
              onClick={() => {
                setActiveCategory('all');
                setSearchQuery('');
                setDietaryFilter('all');
                setMaxPrice(20);
              }}
              className="px-5 py-2 rounded-full bg-amber-600 text-stone-950 font-bold text-xs"
            >
              Reset Filters
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {filtered.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        )}

      </div>
    </div>
  );
};
