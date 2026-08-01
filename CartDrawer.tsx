import React from 'react';
import { motion } from 'motion/react';
import { Sparkles, ArrowRight, Clock, Award, Coffee, Cake, CupSoda, Utensils, CheckCircle2 } from 'lucide-react';
import { useApp } from '../context/AppContext';

export const HeroBanner: React.FC = () => {
  const { setCurrentView, setIsAiBaristaOpen, setActiveCategory, orders } = useApp();

  const currentOrder = orders[0];

  return (
    <section className="py-8 lg:py-12 bg-[#121212] text-zinc-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-4">
        
        {/* Main Bento Grid Row 1 */}
        <div className="grid grid-cols-12 gap-4">
          
          {/* Hero Bento Box 1: Seasonal Special (Col-span-8) */}
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="col-span-12 lg:col-span-8 bg-gradient-to-br from-[#2D2424] via-[#1a1616] to-[#121212] border border-zinc-800 rounded-3xl p-6 sm:p-10 flex flex-col justify-between relative overflow-hidden min-h-[360px]"
          >
            <div className="z-10 max-w-lg space-y-4">
              <span className="text-[#D4A373] font-mono text-xs uppercase tracking-[0.2em] px-3 py-1 rounded-full bg-[#D4A373]/10 border border-[#D4A373]/30 inline-block">
                Seasonal Special
              </span>

              <h1 className="text-3xl sm:text-5xl font-serif font-semibold leading-tight text-zinc-100">
                Ethiopian Yirgacheffe G1
              </h1>

              <p className="text-zinc-400 text-xs sm:text-sm leading-relaxed max-w-md">
                Hand-picked micro-lot roast with delicate notes of bergamot, jasmine blossom, and lemon zest. Lightly roasted to perfection daily.
              </p>

              <div className="flex flex-wrap items-center gap-3 pt-2">
                <button
                  onClick={() => setCurrentView('menu')}
                  className="bg-[#D4A373] hover:bg-[#c39262] text-[#121212] px-7 py-3 rounded-full font-bold uppercase text-xs tracking-widest transition-all shadow-lg shadow-[#D4A373]/20 flex items-center gap-2"
                >
                  <span>Order the Roast</span>
                  <ArrowRight className="w-4 h-4" />
                </button>

                <button
                  onClick={() => setIsAiBaristaOpen(true)}
                  className="bg-zinc-800/90 hover:bg-zinc-800 text-[#D4A373] border border-zinc-700/80 px-5 py-3 rounded-full text-xs font-bold flex items-center gap-2 transition-colors"
                >
                  <Sparkles className="w-4 h-4 text-[#D4A373] animate-pulse" />
                  <span>Ask AI Barista</span>
                </button>
              </div>
            </div>

            <div className="absolute right-[-20px] bottom-[-20px] opacity-15 pointer-events-none">
              <Coffee className="w-72 h-72 text-[#D4A373]" />
            </div>
          </motion.div>

          {/* Quick Categories Bento Box 2 (Col-span-4) */}
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="col-span-12 lg:col-span-4 bg-zinc-900 border border-zinc-800 rounded-3xl p-6 flex flex-col justify-between"
          >
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-xs uppercase tracking-widest font-mono text-zinc-500 font-bold">
                Explore Menu
              </h3>
              <button
                onClick={() => setCurrentView('menu')}
                className="text-[11px] text-[#D4A373] font-bold hover:underline"
              >
                View All
              </button>
            </div>

            <div className="grid grid-cols-2 gap-3 flex-1">
              <button
                onClick={() => {
                  setActiveCategory('coffee');
                  setCurrentView('menu');
                }}
                className="bg-zinc-800/90 hover:bg-zinc-800 border border-zinc-700/60 rounded-2xl p-4 flex flex-col items-center justify-center transition-all group hover:border-[#D4A373]/50"
              >
                <span className="text-2xl mb-1 group-hover:scale-110 transition-transform">☕</span>
                <span className="text-xs font-semibold text-zinc-200">Coffee</span>
              </button>

              <button
                onClick={() => {
                  setActiveCategory('tea');
                  setCurrentView('menu');
                }}
                className="bg-zinc-800/90 hover:bg-zinc-800 border border-zinc-700/60 rounded-2xl p-4 flex flex-col items-center justify-center transition-all group hover:border-[#D4A373]/50"
              >
                <span className="text-2xl mb-1 group-hover:scale-110 transition-transform">🍃</span>
                <span className="text-xs font-semibold text-zinc-200">Teas</span>
              </button>

              <button
                onClick={() => {
                  setActiveCategory('cakes');
                  setCurrentView('menu');
                }}
                className="bg-zinc-800/90 hover:bg-zinc-800 border border-zinc-700/60 rounded-2xl p-4 flex flex-col items-center justify-center transition-all group hover:border-[#D4A373]/50"
              >
                <span className="text-2xl mb-1 group-hover:scale-110 transition-transform">🍰</span>
                <span className="text-xs font-semibold text-zinc-200">Pastries</span>
              </button>

              <button
                onClick={() => {
                  setActiveCategory('breakfast');
                  setCurrentView('menu');
                }}
                className="bg-zinc-800/90 hover:bg-zinc-800 border border-zinc-700/60 rounded-2xl p-4 flex flex-col items-center justify-center transition-all group hover:border-[#D4A373]/50"
              >
                <span className="text-2xl mb-1 group-hover:scale-110 transition-transform">🥪</span>
                <span className="text-xs font-semibold text-zinc-200">Breakfast</span>
              </button>
            </div>
          </motion.div>

        </div>

        {/* Bento Grid Row 2 */}
        <div className="grid grid-cols-12 gap-4">
          
          {/* Ongoing Order / Quick Tracking Bento (Col-span-6) */}
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="col-span-12 lg:col-span-6 bg-[#D4A373] text-[#121212] rounded-3xl p-6 sm:p-8 flex flex-col justify-between relative overflow-hidden shadow-xl min-h-[220px]"
          >
            <div>
              <div className="flex items-center justify-between mb-2">
                <div className="flex items-center gap-2">
                  <div className="w-2.5 h-2.5 bg-[#121212] rounded-full animate-ping" />
                  <span className="text-[10px] uppercase font-mono font-extrabold tracking-wider">
                    {currentOrder ? `Ongoing Order #${currentOrder.orderNumber}` : 'Café Live Kitchen'}
                  </span>
                </div>
                <span className="text-[10px] font-bold uppercase bg-[#121212]/10 px-2.5 py-1 rounded-full">
                  Express Pickup
                </span>
              </div>

              <h3 className="text-2xl sm:text-3xl font-serif font-bold leading-tight">
                {currentOrder ? `Status: ${currentOrder.orderStatus.replace(/_/g, ' ')}` : 'Preparing Fresh Micro-Batches...'}
              </h3>
              <p className="text-xs font-medium text-[#121212]/80 mt-1">
                {currentOrder ? 'Your barista is grinding origin beans & preparing your order.' : 'Fast 15-minute hot delivery & counter pickup available.'}
              </p>
            </div>

            <div className="flex items-end justify-between pt-4 border-t border-[#121212]/20 relative z-10">
              <div className="flex items-center gap-4">
                <div>
                  <span className="text-[9px] uppercase font-bold text-[#121212]/60 block">Est. Time</span>
                  <span className="text-lg font-bold font-mono">12-15 mins</span>
                </div>
                <div className="w-[1px] h-8 bg-[#121212]/20" />
                <div>
                  <span className="text-[9px] uppercase font-bold text-[#121212]/60 block">Barista</span>
                  <span className="text-sm font-bold">Liam O'Connor</span>
                </div>
              </div>

              <button
                onClick={() => setCurrentView('track')}
                className="bg-[#121212] hover:bg-zinc-900 text-zinc-100 px-5 py-2.5 rounded-xl text-xs font-bold transition-colors"
              >
                Track Live Order
              </button>
            </div>
          </motion.div>

          {/* Feature Badge 1 Bento Card (Col-span-3) */}
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="col-span-12 sm:col-span-6 lg:col-span-3 bg-zinc-900 border border-zinc-800 rounded-3xl p-6 flex flex-col justify-between"
          >
            <div className="w-10 h-10 rounded-2xl bg-zinc-800 border border-zinc-700 flex items-center justify-center text-[#D4A373] mb-4">
              <Award className="w-5 h-5" />
            </div>
            <div>
              <span className="text-[10px] font-mono text-zinc-500 uppercase tracking-widest block mb-1">
                Quality First
              </span>
              <h4 className="font-serif text-lg font-bold text-zinc-100">100% Micro-Lot Beans</h4>
              <p className="text-xs text-zinc-400 mt-1">Direct trade beans ethically sourced & freshly roasted daily.</p>
            </div>
          </motion.div>

          {/* Feature Badge 2 Bento Card (Col-span-3) */}
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.4 }}
            className="col-span-12 sm:col-span-6 lg:col-span-3 bg-zinc-900 border border-zinc-800 rounded-3xl p-6 flex flex-col justify-between"
          >
            <div className="w-10 h-10 rounded-2xl bg-zinc-800 border border-zinc-700 flex items-center justify-center text-[#D4A373] mb-4">
              <Clock className="w-5 h-5" />
            </div>
            <div>
              <span className="text-[10px] font-mono text-zinc-500 uppercase tracking-widest block mb-1">
                Piping Hot
              </span>
              <h4 className="font-serif text-lg font-bold text-zinc-100">15-Min Guaranteed</h4>
              <p className="text-xs text-zinc-400 mt-1">Thermal courier insulation maintains optimal drinking temperature.</p>
            </div>
          </motion.div>

        </div>

      </div>
    </section>
  );
};

