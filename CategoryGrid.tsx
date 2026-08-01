import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Sparkles, X, Coffee, ArrowRight, ShoppingBag, CheckCircle2, Loader2, Compass } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { AiBaristaRecommendation, Product } from '../types';

export const AiBaristaModal: React.FC = () => {
  const { isAiBaristaOpen, setIsAiBaristaOpen, products, addToCart, showToast } = useApp();

  const [prompt, setPrompt] = useState('');
  const [loading, setLoading] = useState(false);
  const [recommendation, setRecommendation] = useState<AiBaristaRecommendation | null>(null);

  if (!isAiBaristaOpen) return null;

  const quickPrompts = [
    'Warm, sweet espresso drink for a rainy morning',
    'Refreshing iced matcha or fruit tea craving',
    'High-protein savory breakfast with a strong cold brew',
    'Decaf pastry & tea pairing for late afternoon relax',
  ];

  const handleConsultAi = async (userText: string) => {
    if (!userText.trim()) return;
    setPrompt(userText);
    setLoading(true);
    setRecommendation(null);

    try {
      const res = await fetch('/api/ai-barista', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ userPrompt: userText }),
      });

      if (res.ok) {
        const data: AiBaristaRecommendation = await res.json();
        setRecommendation(data);
      } else {
        throw new Error('Server returned error');
      }
    } catch (err) {
      console.warn('AI Barista error, generating fallback:', err);
      // Fallback
      const recs = products.filter((p) => p.isBestSeller).slice(0, 2);
      setRecommendation({
        recommendedProductIds: recs.map((p) => p.id),
        headline: 'Barista Special Selection',
        reasoning: `To match "${userText}", our master barista recommends our top handcrafted customer favorites!`,
        pairingSuggestion: 'Pairing rich espresso with a fresh butter croissant yields perfect flavor harmony.',
        customizationAdvice: 'We recommend requesting oat milk and 50% sweetness for a smooth, velvety sip.',
      });
    } finally {
      setLoading(false);
    }
  };

  const matchedProducts = recommendation
    ? products.filter((p) => recommendation.recommendedProductIds.includes(p.id))
    : [];

  const handleAddAllRecommendedToCart = () => {
    matchedProducts.forEach((prod) => {
      addToCart(prod, 1);
    });
    showToast('Pair Added to Cart', 'Recommended beverage & food added!', 'success');
    setIsAiBaristaOpen(false);
  };

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-stone-950/85 backdrop-blur-md overflow-y-auto">
        <motion.div
          initial={{ opacity: 0, scale: 0.9, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.9, y: 20 }}
          className="relative w-full max-w-2xl bg-stone-900 border border-amber-800/60 rounded-3xl shadow-2xl overflow-hidden my-8 p-6 text-stone-100 space-y-6"
        >
          {/* Header */}
          <div className="flex items-start justify-between border-b border-stone-800 pb-4">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-amber-500 to-amber-700 flex items-center justify-center text-stone-950 shadow-lg shadow-amber-950/60">
                <Sparkles className="w-6 h-6 animate-spin-slow" />
              </div>
              <div>
                <h3 className="font-serif text-2xl font-bold text-amber-200">AI Master Barista</h3>
                <p className="text-stone-400 text-xs">Tell us your mood or flavor preference for personalized pairings</p>
              </div>
            </div>

            <button
              onClick={() => setIsAiBaristaOpen(false)}
              className="p-2 rounded-full bg-stone-800 text-stone-400 hover:text-stone-100 hover:bg-stone-700 transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Quick Prompt Selector */}
          <div className="space-y-2">
            <label className="text-xs font-semibold text-amber-400 uppercase tracking-wider block">
              Quick Inspiration Tags
            </label>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              {quickPrompts.map((q) => (
                <button
                  key={q}
                  onClick={() => handleConsultAi(q)}
                  disabled={loading}
                  className="p-3 rounded-xl bg-stone-800/80 border border-stone-700/80 hover:border-amber-600 hover:bg-stone-800 text-left text-xs text-stone-300 hover:text-amber-200 transition-all flex items-center justify-between group"
                >
                  <span className="line-clamp-1">{q}</span>
                  <Compass className="w-3.5 h-3.5 text-stone-500 group-hover:text-amber-400 shrink-0" />
                </button>
              ))}
            </div>
          </div>

          {/* Input Box */}
          <div className="space-y-2">
            <label className="text-xs font-semibold text-stone-300 block">Or describe what you're craving right now:</label>
            <div className="flex gap-2">
              <input
                type="text"
                value={prompt}
                onChange={(e) => setPrompt(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && handleConsultAi(prompt)}
                placeholder="E.g., I want something creamy and cold with a hazelnut cake..."
                className="flex-1 bg-stone-800 border border-stone-700 rounded-xl px-4 py-3 text-xs sm:text-sm text-stone-100 focus:outline-none focus:border-amber-500 placeholder-stone-500"
              />
              <button
                onClick={() => handleConsultAi(prompt)}
                disabled={loading || !prompt.trim()}
                className="px-5 py-3 rounded-xl bg-amber-600 hover:bg-amber-500 disabled:opacity-50 text-stone-950 font-bold text-xs sm:text-sm flex items-center gap-2 transition-all shadow-md shrink-0"
              >
                {loading ? <Loader2 className="w-4 h-4 animate-spin" /> : <Sparkles className="w-4 h-4" />}
                <span>Ask Barista</span>
              </button>
            </div>
          </div>

          {/* Loading State */}
          {loading && (
            <div className="p-8 text-center space-y-3 bg-stone-950/50 rounded-2xl border border-stone-800">
              <Coffee className="w-10 h-10 text-amber-400 mx-auto animate-bounce" />
              <p className="text-stone-300 font-serif text-sm font-semibold">Consulting Gemini AI Barista...</p>
              <p className="text-stone-500 text-xs">Analyzing menu aromas, flavor profiles, and pairing notes...</p>
            </div>
          )}

          {/* Recommendation Output */}
          {recommendation && !loading && (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="p-5 rounded-2xl bg-amber-950/30 border border-amber-800/60 space-y-4"
            >
              <div className="space-y-1">
                <span className="px-2.5 py-0.5 rounded-full bg-amber-500/20 text-amber-300 text-[10px] font-bold uppercase tracking-wider border border-amber-600/40">
                  Recommended Pairing
                </span>
                <h4 className="font-serif text-xl font-bold text-amber-100">{recommendation.headline}</h4>
                <p className="text-stone-300 text-xs leading-relaxed">{recommendation.reasoning}</p>
              </div>

              {/* Matched Product Cards */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
                {matchedProducts.map((prod) => (
                  <div
                    key={prod.id}
                    className="flex items-center gap-3 p-3 rounded-xl bg-stone-800/90 border border-stone-700/80"
                  >
                    <img src={prod.image} alt={prod.name} className="w-14 h-14 rounded-lg object-cover shrink-0" />
                    <div className="flex-1 min-w-0">
                      <h5 className="font-semibold text-xs text-stone-100 truncate">{prod.name}</h5>
                      <span className="text-[11px] text-amber-300 font-bold">${prod.price.toFixed(2)}</span>
                      <p className="text-[10px] text-stone-400 truncate">{prod.categoryName}</p>
                    </div>
                  </div>
                ))}
              </div>

              {/* Advice */}
              {recommendation.customizationAdvice && (
                <div className="p-3 rounded-xl bg-stone-900/80 border border-stone-800 text-xs text-stone-300 flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
                  <span>
                    <strong className="text-amber-200">Barista Tip:</strong> {recommendation.customizationAdvice}
                  </span>
                </div>
              )}

              {/* Add All CTA */}
              <button
                onClick={handleAddAllRecommendedToCart}
                className="w-full py-3 rounded-xl bg-gradient-to-r from-amber-600 to-amber-700 hover:from-amber-500 hover:to-amber-600 text-stone-950 font-bold text-xs sm:text-sm shadow-xl flex items-center justify-center gap-2 transition-all"
              >
                <ShoppingBag className="w-4 h-4" />
                <span>Add Recommended Pair to Order</span>
              </button>
            </motion.div>
          )}
        </motion.div>
      </div>
    </AnimatePresence>
  );
};
