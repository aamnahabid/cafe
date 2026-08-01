import React from 'react';
import { Coffee, CupSoda, Cake, Utensils, Egg, Sparkles, Flame, Grid } from 'lucide-react';
import { useApp } from '../context/AppContext';

export const CategoryGrid: React.FC = () => {
  const { categories, activeCategory, setActiveCategory, setCurrentView } = useApp();

  const getCategoryIcon = (iconName: string) => {
    switch (iconName) {
      case 'Coffee':
        return <Coffee className="w-5 h-5" />;
      case 'CupSoda':
        return <CupSoda className="w-5 h-5" />;
      case 'Cake':
        return <Cake className="w-5 h-5" />;
      case 'Utensils':
        return <Utensils className="w-5 h-5" />;
      case 'Egg':
        return <Egg className="w-5 h-5" />;
      case 'Sparkles':
        return <Sparkles className="w-5 h-5" />;
      case 'Flame':
        return <Flame className="w-5 h-5" />;
      default:
        return <Coffee className="w-5 h-5" />;
    }
  };

  const handleSelectCategory = (catId: string) => {
    setActiveCategory(catId);
    setCurrentView('menu');
  };

  return (
    <section className="py-8 bg-[#121212] border-y border-zinc-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between mb-6">
          <div>
            <span className="text-[10px] font-mono text-[#D4A373] uppercase tracking-[0.2em] block mb-1">
              Curated Menu
            </span>
            <h2 className="font-serif text-2xl font-bold text-zinc-100">Explore Categories</h2>
          </div>

          <button
            onClick={() => handleSelectCategory('all')}
            className="text-xs font-bold text-[#D4A373] hover:underline flex items-center gap-1 font-mono uppercase tracking-wider"
          >
            <Grid className="w-3.5 h-3.5" />
            <span>View All ({categories.length})</span>
          </button>
        </div>

        {/* Bento / Grid Categories */}
        <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-8 gap-3">
          {/* All Category Pill */}
          <button
            onClick={() => handleSelectCategory('all')}
            className={`flex flex-col items-center justify-center p-4 rounded-2xl border transition-all text-center group ${
              activeCategory === 'all'
                ? 'bg-[#D4A373] text-[#121212] border-[#D4A373] font-bold shadow-lg shadow-[#D4A373]/10 scale-105'
                : 'bg-zinc-900 text-zinc-300 border-zinc-800 hover:border-[#D4A373]/50 hover:bg-zinc-800'
            }`}
          >
            <div
              className={`w-10 h-10 rounded-xl flex items-center justify-center mb-2 transition-transform group-hover:scale-110 ${
                activeCategory === 'all' ? 'bg-[#121212] text-[#D4A373]' : 'bg-zinc-800 text-[#D4A373]'
              }`}
            >
              <Grid className="w-5 h-5" />
            </div>
            <span className="text-xs font-semibold truncate w-full">All Items</span>
          </button>

          {categories.map((cat) => {
            const isSelected = activeCategory === cat.id;
            return (
              <button
                key={cat.id}
                onClick={() => handleSelectCategory(cat.id)}
                className={`flex flex-col items-center justify-center p-4 rounded-2xl border transition-all text-center group ${
                  isSelected
                    ? 'bg-[#D4A373] text-[#121212] border-[#D4A373] font-bold shadow-lg shadow-[#D4A373]/10 scale-105'
                    : 'bg-zinc-900 text-zinc-300 border-zinc-800 hover:border-[#D4A373]/50 hover:bg-zinc-800'
                }`}
              >
                <div
                  className={`w-10 h-10 rounded-xl flex items-center justify-center mb-2 transition-transform group-hover:scale-110 ${
                    isSelected ? 'bg-[#121212] text-[#D4A373]' : 'bg-zinc-800 text-[#D4A373]'
                  }`}
                >
                  {getCategoryIcon(cat.iconName)}
                </div>
                <span className="text-xs font-semibold truncate w-full">{cat.name}</span>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
};
