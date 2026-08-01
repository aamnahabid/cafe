import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, Trash2, Plus, Minus, Tag, ShoppingBag, ArrowRight, Sparkles, Check, AlertCircle } from 'lucide-react';
import { useApp } from '../context/AppContext';

interface CartDrawerProps {
  onOpenCheckout: () => void;
}

export const CartDrawer: React.FC<CartDrawerProps> = ({ onOpenCheckout }) => {
  const {
    isCartOpen,
    setIsCartOpen,
    cart,
    removeFromCart,
    updateCartQuantity,
    clearCart,
    appliedCoupon,
    applyCoupon,
    removeCoupon,
    cartSubtotal,
    cartDiscount,
    cartTax,
    cartDeliveryFee,
    cartTotal,
    setCurrentView,
  } = useApp();

  const [couponInput, setCouponInput] = useState('');
  const [couponLoading, setCouponLoading] = useState(false);

  if (!isCartOpen) return null;

  const handleApplyCoupon = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!couponInput.trim()) return;
    setCouponLoading(true);
    await applyCoupon(couponInput);
    setCouponLoading(false);
    setCouponInput('');
  };

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex justify-end bg-stone-950/80 backdrop-blur-sm">
        <motion.div
          initial={{ x: '100%' }}
          animate={{ x: 0 }}
          exit={{ x: '100%' }}
          transition={{ type: 'spring', damping: 25, stiffness: 200 }}
          className="relative w-full max-w-md bg-stone-900 border-l border-amber-900/50 h-full flex flex-col shadow-2xl text-stone-100"
        >
          {/* Header */}
          <div className="p-5 border-b border-stone-800 flex items-center justify-between bg-stone-950/60">
            <div className="flex items-center gap-2">
              <ShoppingBag className="w-5 h-5 text-amber-400" />
              <h3 className="font-serif text-lg font-bold text-stone-100">Your Cart</h3>
              <span className="text-xs px-2 py-0.5 rounded-full bg-amber-500/20 text-amber-300 font-bold">
                {cart.reduce((sum, item) => sum + item.quantity, 0)} items
              </span>
            </div>

            <button
              onClick={() => setIsCartOpen(false)}
              className="p-2 rounded-full text-stone-400 hover:text-stone-100 hover:bg-stone-800 transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Cart Item List */}
          {cart.length === 0 ? (
            <div className="flex-1 flex flex-col items-center justify-center p-8 text-center space-y-4">
              <div className="w-16 h-16 rounded-full bg-stone-800 flex items-center justify-center text-stone-500">
                <ShoppingBag className="w-8 h-8 text-stone-600" />
              </div>
              <h4 className="font-serif text-lg font-bold text-stone-300">Your cart is empty</h4>
              <p className="text-stone-500 text-xs max-w-xs">
                Explore our artisanal espresso drinks, cakes, and gourmet sandwiches to craft your order.
              </p>
              <button
                onClick={() => {
                  setIsCartOpen(false);
                  setCurrentView('menu');
                }}
                className="px-6 py-2.5 rounded-full bg-amber-600 hover:bg-amber-500 text-stone-950 font-bold text-xs transition-colors shadow-lg"
              >
                Browse Menu
              </button>
            </div>
          ) : (
            <div className="flex-1 overflow-y-auto p-5 space-y-4 divide-y divide-stone-800/80">
              {cart.map((item) => (
                <div key={item.id} className="pt-4 first:pt-0 flex gap-3">
                  <img
                    src={item.product.image}
                    alt={item.product.name}
                    className="w-16 h-16 rounded-xl object-cover shrink-0 bg-stone-950 border border-stone-800"
                  />

                  <div className="flex-1 min-w-0 space-y-1">
                    <div className="flex items-start justify-between gap-2">
                      <h4 className="font-semibold text-xs text-stone-100 truncate">{item.product.name}</h4>
                      <button
                        onClick={() => removeFromCart(item.id)}
                        className="text-stone-500 hover:text-red-400 transition-colors p-1"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>

                    {/* Selected Customization Tags */}
                    {item.selectedOptions && (
                      <div className="flex flex-wrap gap-1 text-[10px] text-amber-300/90 font-medium">
                        {item.selectedOptions.milk && <span>• {item.selectedOptions.milk}</span>}
                        {item.selectedOptions.sugar && <span>• {item.selectedOptions.sugar}</span>}
                        {item.selectedOptions.ice && <span>• {item.selectedOptions.ice}</span>}
                        {item.selectedOptions.toppings?.map((top) => (
                          <span key={top}>• {top}</span>
                        ))}
                        {item.selectedOptions.extraShots && (
                          <span>• +{item.selectedOptions.extraShots} Espresso Shot(s)</span>
                        )}
                        {item.selectedOptions.specialInstructions && (
                          <span className="italic block text-stone-400 w-full truncate">
                            Note: "{item.selectedOptions.specialInstructions}"
                          </span>
                        )}
                      </div>
                    )}

                    <div className="flex items-center justify-between pt-1">
                      <span className="font-bold text-xs text-amber-200">
                        ${item.totalPrice.toFixed(2)}
                      </span>

                      {/* Quantity Buttons */}
                      <div className="flex items-center gap-2 bg-stone-800 px-2 py-1 rounded-lg border border-stone-700">
                        <button
                          onClick={() => updateCartQuantity(item.id, -1)}
                          className="text-stone-400 hover:text-stone-100"
                        >
                          <Minus className="w-3 h-3" />
                        </button>
                        <span className="text-xs font-bold text-stone-200 w-4 text-center">
                          {item.quantity}
                        </span>
                        <button
                          onClick={() => updateCartQuantity(item.id, 1)}
                          className="text-stone-400 hover:text-stone-100"
                        >
                          <Plus className="w-3 h-3" />
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* Footer & Order Summary */}
          {cart.length > 0 && (
            <div className="p-5 bg-stone-950 border-t border-amber-900/40 space-y-4">
              {/* Coupon Form */}
              {appliedCoupon ? (
                <div className="p-2.5 rounded-xl bg-amber-950/60 border border-amber-800/60 flex items-center justify-between text-xs">
                  <div className="flex items-center gap-2 text-amber-300 font-semibold">
                    <Tag className="w-3.5 h-3.5" />
                    <span>Coupon '{appliedCoupon.code}' Applied</span>
                  </div>
                  <button
                    onClick={removeCoupon}
                    className="text-xs text-stone-400 hover:text-red-400 underline"
                  >
                    Remove
                  </button>
                </div>
              ) : (
                <form onSubmit={handleApplyCoupon} className="flex gap-2">
                  <div className="relative flex-1">
                    <Tag className="absolute left-3 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-stone-500" />
                    <input
                      type="text"
                      value={couponInput}
                      onChange={(e) => setCouponInput(e.target.value)}
                      placeholder="Promo code (e.g. WELCOME10)"
                      className="w-full bg-stone-800 text-stone-100 text-xs pl-9 pr-3 py-2 rounded-xl border border-stone-700 focus:outline-none focus:border-amber-500 uppercase"
                    />
                  </div>
                  <button
                    type="submit"
                    disabled={couponLoading || !couponInput.trim()}
                    className="px-4 py-2 rounded-xl bg-stone-800 hover:bg-stone-700 text-amber-300 font-semibold text-xs border border-amber-800/50 disabled:opacity-50"
                  >
                    Apply
                  </button>
                </form>
              )}

              {/* Financial Totals */}
              <div className="space-y-1.5 text-xs text-stone-300 border-t border-stone-800 pt-3">
                <div className="flex justify-between">
                  <span>Subtotal</span>
                  <span>${cartSubtotal.toFixed(2)}</span>
                </div>

                {cartDiscount > 0 && (
                  <div className="flex justify-between text-amber-400 font-semibold">
                    <span>Discount</span>
                    <span>-${cartDiscount.toFixed(2)}</span>
                  </div>
                )}

                <div className="flex justify-between">
                  <span>Estimated Tax (8.5%)</span>
                  <span>${cartTax.toFixed(2)}</span>
                </div>

                <div className="flex justify-between">
                  <span>Delivery Fee</span>
                  <span>{cartDeliveryFee === 0 ? 'FREE' : `$${cartDeliveryFee.toFixed(2)}`}</span>
                </div>

                <div className="flex justify-between font-serif text-base font-bold text-amber-100 pt-2 border-t border-stone-800">
                  <span>Grand Total</span>
                  <span className="text-amber-300">${cartTotal.toFixed(2)}</span>
                </div>
              </div>

              {/* Checkout Button */}
              <button
                onClick={() => {
                  setIsCartOpen(false);
                  onOpenCheckout();
                }}
                className="w-full py-3.5 rounded-2xl bg-gradient-to-r from-amber-600 to-amber-700 hover:from-amber-500 hover:to-amber-600 text-stone-950 font-bold text-sm shadow-xl flex items-center justify-center gap-2 transition-all hover:scale-[1.01]"
              >
                <span>Proceed to Checkout</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          )}
        </motion.div>
      </div>
    </AnimatePresence>
  );
};
