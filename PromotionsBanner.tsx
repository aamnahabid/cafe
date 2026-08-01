import React from 'react';
import { Sparkles, ArrowRight } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { ProductCard } from './ProductCard';

export const FeaturedProducts: React.FC = () => {
  const { products, setCurrentView } = useApp();

  const featured = products.filter((p) => p.isBestSeller || p.isNewItem).slice(0, 8);

  return (
    <section className="py-12 bg-[#121212]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div>
            <span className="text-[10px] font-mono font-bold text-[#D4A373] uppercase tracking-[0.2em] flex items-center gap-1">
              <Sparkles className="w-3.5 h-3.5" /> Customer Favorites
            </span>
            <h2 className="font-serif text-3xl font-bold text-zinc-100">Featured Specialties</h2>
          </div>

          <button
            onClick={() => setCurrentView('menu')}
            className="text-xs font-bold font-mono text-[#D4A373] hover:underline flex items-center gap-1 uppercase tracking-wider"
          >
            <span>Explore Full Menu</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {featured.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </div>
    </section>
  );
};
