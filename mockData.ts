import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, Plus, Minus, ShoppingBag, Star, Sparkles, Check, Coffee } from 'lucide-react';
import { Product, SelectedCustomization } from '../types';
import { useApp } from '../context/AppContext';

export const ProductModal: React.FC = () => {
  const { customizingProduct, setCustomizingProduct, addToCart } = useApp();

  const product = customizingProduct;

  const [quantity, setQuantity] = useState(1);
  const [selectedMilk, setSelectedMilk] = useState<string>('');
  const [selectedSugar, setSelectedSugar] = useState<string>('');
  const [selectedIce, setSelectedIce] = useState<string>('');
  const [selectedToppings, setSelectedToppings] = useState<string[]>([]);
  const [extraShots, setExtraShots] = useState(0);
  const [specialInstructions, setSpecialInstructions] = useState('');

  // Reset defaults when product changes
  useEffect(() => {
    if (product) {
      setQuantity(1);
      setSelectedMilk(product.customization?.milkOptions?.[0] || '');
      setSelectedSugar(product.customization?.sugarLevels?.[0] || '');
      setSelectedIce(product.customization?.iceLevels?.[0] || '');
      setSelectedToppings([]);
      setExtraShots(0);
      setSpecialInstructions('');
    }
  }, [product]);

  if (!product) return null;

  // Calculate live total price
  let extraOptionsCost = 0;
  if (selectedMilk.includes('+$')) {
    const match = selectedMilk.match(/\+\s*\$(\d+(\.\d+)?)/);
    if (match) extraOptionsCost += parseFloat(match[1]);
  }
  selectedToppings.forEach((topName) => {
    const match = topName.match(/\+\s*\$(\d+(\.\d+)?)/);
    if (match) extraOptionsCost += parseFloat(match[1]);
    else if (product.customization?.toppings) {
      const found = product.customization.toppings.find((t) => t.name === topName);
      if (found) extraOptionsCost += found.price;
    }
  });
  extraOptionsCost += extraShots * 1.0;

  const unitPrice = product.price + extraOptionsCost;
  const totalPrice = unitPrice * quantity;

  const toggleTopping = (toppingName: string) => {
    setSelectedToppings((prev) =>
      prev.includes(toppingName) ? prev.filter((t) => t !== toppingName) : [...prev, toppingName]
    );
  };

  const handleAddToCart = () => {
    const customOptions: SelectedCustomization = {
      milk: selectedMilk || undefined,
      sugar: selectedSugar || undefined,
      ice: selectedIce || undefined,
      toppings: selectedToppings.length > 0 ? selectedToppings : undefined,
      extraShots: extraShots > 0 ? extraShots : undefined,
      specialInstructions: specialInstructions.trim() || undefined,
    };

    addToCart(product, quantity, customOptions);
    setCustomizingProduct(null);
  };

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-stone-950/80 backdrop-blur-md overflow-y-auto">
        <motion.div
          initial={{ opacity: 0, scale: 0.9, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.9, y: 20 }}
          className="relative w-full max-w-2xl bg-stone-900 border border-amber-900/50 rounded-3xl shadow-2xl overflow-hidden my-8 max-h-[90vh] flex flex-col text-stone-100"
        >
          {/* Close Button */}
          <button
            onClick={() => setCustomizingProduct(null)}
            className="absolute top-4 right-4 z-20 p-2 rounded-full bg-stone-950/70 text-stone-300 hover:text-stone-100 hover:bg-stone-950 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>

          {/* Header Image */}
          <div className="relative h-56 sm:h-64 w-full bg-stone-950 shrink-0">
            <img src={product.image} alt={product.name} className="w-full h-full object-cover" />
            <div className="absolute inset-0 bg-gradient-to-t from-stone-900 via-stone-900/30 to-transparent" />
            
            <div className="absolute bottom-4 left-6 right-6">
              <span className="text-xs font-semibold text-amber-400 uppercase tracking-widest block mb-1">
                {product.categoryName}
              </span>
              <h2 className="font-serif text-2xl sm:text-3xl font-bold text-stone-100">{product.name}</h2>
              <div className="flex items-center gap-3 mt-1 text-xs text-stone-300">
                <span className="flex items-center gap-1 font-bold text-amber-400">
                  <Star className="w-3.5 h-3.5 fill-amber-400" /> {product.rating.toFixed(1)} ({product.reviewCount} reviews)
                </span>
                <span>•</span>
                <span>Base Price: ${product.price.toFixed(2)}</span>
              </div>
            </div>
          </div>

          {/* Modal Scrollable Options Body */}
          <div className="p-6 overflow-y-auto space-y-6 flex-1 text-sm text-stone-200">
            <p className="text-stone-300 text-xs sm:text-sm leading-relaxed">{product.description}</p>

            {/* Milk Options */}
            {product.customization?.milkOptions && (
              <div className="space-y-2">
                <h4 className="font-semibold text-amber-200 text-xs uppercase tracking-wider flex items-center gap-1.5">
                  <Coffee className="w-4 h-4 text-amber-400" /> Choose Milk
                </h4>
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                  {product.customization.milkOptions.map((milk) => (
                    <button
                      key={milk}
                      onClick={() => setSelectedMilk(milk)}
                      className={`p-2.5 rounded-xl border text-xs font-medium text-left transition-all ${
                        selectedMilk === milk
                          ? 'bg-amber-600/20 border-amber-500 text-amber-300 font-bold'
                          : 'bg-stone-800/60 border-stone-700/80 hover:border-stone-500 text-stone-300'
                      }`}
                    >
                      {milk}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Sweetness Options */}
            {product.customization?.sugarLevels && (
              <div className="space-y-2">
                <h4 className="font-semibold text-amber-200 text-xs uppercase tracking-wider">Sweetness Level</h4>
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                  {product.customization.sugarLevels.map((sugar) => (
                    <button
                      key={sugar}
                      onClick={() => setSelectedSugar(sugar)}
                      className={`p-2.5 rounded-xl border text-xs font-medium text-center transition-all ${
                        selectedSugar === sugar
                          ? 'bg-amber-600/20 border-amber-500 text-amber-300 font-bold'
                          : 'bg-stone-800/60 border-stone-700/80 hover:border-stone-500 text-stone-300'
                      }`}
                    >
                      {sugar}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Ice / Temperature Options */}
            {product.customization?.iceLevels && (
              <div className="space-y-2">
                <h4 className="font-semibold text-amber-200 text-xs uppercase tracking-wider">Ice & Temperature</h4>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                  {product.customization.iceLevels.map((ice) => (
                    <button
                      key={ice}
                      onClick={() => setSelectedIce(ice)}
                      className={`p-2.5 rounded-xl border text-xs font-medium text-center transition-all ${
                        selectedIce === ice
                          ? 'bg-amber-600/20 border-amber-500 text-amber-300 font-bold'
                          : 'bg-stone-800/60 border-stone-700/80 hover:border-stone-500 text-stone-300'
                      }`}
                    >
                      {ice}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Extra Toppings */}
            {product.customization?.toppings && (
              <div className="space-y-2">
                <h4 className="font-semibold text-amber-200 text-xs uppercase tracking-wider">Extra Toppings</h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  {product.customization.toppings.map((top) => {
                    const topLabel = `${top.name} (+ $${top.price.toFixed(2)})`;
                    const isChecked = selectedToppings.includes(topLabel);
                    return (
                      <button
                        key={top.name}
                        onClick={() => toggleTopping(topLabel)}
                        className={`p-3 rounded-xl border text-xs font-medium flex items-center justify-between transition-all ${
                          isChecked
                            ? 'bg-amber-600/20 border-amber-500 text-amber-200'
                            : 'bg-stone-800/60 border-stone-700/80 hover:border-stone-500 text-stone-300'
                        }`}
                      >
                        <span>{top.name}</span>
                        <span className="text-amber-400 font-semibold flex items-center gap-1">
                          +${top.price.toFixed(2)}
                          {isChecked && <Check className="w-3.5 h-3.5 text-amber-400" />}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>
            )}

            {/* Extra Shots */}
            {product.customization?.extraShots && (
              <div className="flex items-center justify-between p-3.5 bg-stone-800/60 rounded-xl border border-stone-700/80">
                <div>
                  <h4 className="font-semibold text-amber-200 text-xs uppercase tracking-wider">Extra Espresso Shots</h4>
                  <p className="text-[11px] text-stone-400">+$1.00 per shot</p>
                </div>
                <div className="flex items-center gap-3">
                  <button
                    onClick={() => setExtraShots(Math.max(0, extraShots - 1))}
                    disabled={extraShots === 0}
                    className="w-8 h-8 rounded-lg bg-stone-700 disabled:opacity-40 flex items-center justify-center"
                  >
                    <Minus className="w-4 h-4" />
                  </button>
                  <span className="font-bold text-sm text-stone-100">{extraShots}</span>
                  <button
                    onClick={() => setExtraShots(Math.min(product.customization?.extraShots || 3, extraShots + 1))}
                    className="w-8 h-8 rounded-lg bg-amber-600 hover:bg-amber-500 text-stone-950 font-bold flex items-center justify-center"
                  >
                    <Plus className="w-4 h-4" />
                  </button>
                </div>
              </div>
            )}

            {/* Special Instructions */}
            <div className="space-y-1.5">
              <label className="font-semibold text-amber-200 text-xs uppercase tracking-wider block">
                Special Instructions
              </label>
              <textarea
                value={specialInstructions}
                onChange={(e) => setSpecialInstructions(e.target.value)}
                placeholder="E.g., extra hot, oat milk froth on top, allergy notes..."
                rows={2}
                className="w-full bg-stone-800 border border-stone-700 rounded-xl p-3 text-xs text-stone-100 focus:outline-none focus:border-amber-500 placeholder-stone-500"
              />
            </div>
          </div>

          {/* Modal Footer Bar */}
          <div className="p-4 sm:p-6 bg-stone-950 border-t border-amber-900/40 flex items-center justify-between gap-4">
            {/* Quantity Selector */}
            <div className="flex items-center gap-3 bg-stone-800 p-1.5 rounded-2xl border border-stone-700">
              <button
                onClick={() => setQuantity(Math.max(1, quantity - 1))}
                className="w-8 h-8 rounded-xl bg-stone-700 hover:bg-stone-600 flex items-center justify-center text-stone-200 transition-colors"
              >
                <Minus className="w-4 h-4" />
              </button>
              <span className="font-extrabold text-sm w-6 text-center text-amber-200">{quantity}</span>
              <button
                onClick={() => setQuantity(quantity + 1)}
                className="w-8 h-8 rounded-xl bg-amber-600 hover:bg-amber-500 flex items-center justify-center text-stone-950 font-bold transition-colors"
              >
                <Plus className="w-4 h-4" />
              </button>
            </div>

            {/* Submit CTA */}
            <button
              onClick={handleAddToCart}
              className="flex-1 py-3.5 px-6 rounded-2xl bg-gradient-to-r from-amber-600 to-amber-700 hover:from-amber-500 hover:to-amber-600 text-stone-950 font-bold text-sm shadow-xl flex items-center justify-between transition-all"
            >
              <span className="flex items-center gap-2">
                <ShoppingBag className="w-4 h-4" /> Add to Order
              </span>
              <span className="font-extrabold text-base">${totalPrice.toFixed(2)}</span>
            </button>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};
