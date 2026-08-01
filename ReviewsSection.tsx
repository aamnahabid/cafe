import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import confetti from 'canvas-confetti';
import {
  X,
  MapPin,
  CreditCard,
  Truck,
  ShoppingBag,
  CheckCircle2,
  Lock,
  Clock,
  ChevronRight,
  ShieldCheck,
  Smartphone,
  DollarSign,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { PaymentMethod, OrderType } from '../types';

interface CheckoutModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const CheckoutModal: React.FC<CheckoutModalProps> = ({ isOpen, onClose }) => {
  const {
    currentUser,
    cart,
    cartSubtotal,
    cartDiscount,
    cartTax,
    cartDeliveryFee,
    cartTotal,
    placeOrder,
  } = useApp();

  const [orderType, setOrderType] = useState<OrderType>('delivery');
  const [deliveryAddress, setDeliveryAddress] = useState(
    currentUser.addresses.find((a) => a.isDefault)?.address || '742 Evergreen Terrace, Apt 4B, Springfield, CA 90210'
  );
  const [deliveryInstructions, setDeliveryInstructions] = useState('Ring doorbell twice. Leave on front porch.');
  const [pickupTime, setPickupTime] = useState('In 15 - 20 minutes');
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod>('credit_card');

  // Card Inputs for simulated checkout
  const [cardNumber, setCardNumber] = useState('4532 •••• •••• 8892');
  const [cardExp, setCardExp] = useState('12/28');
  const [cardCvc, setCardCvc] = useState('882');
  const [cardName, setCardName] = useState(currentUser.fullName);

  const [submitting, setSubmitting] = useState(false);

  if (!isOpen) return null;

  const handleCompleteOrder = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);

    try {
      await placeOrder({
        customerId: currentUser.id,
        customerName: currentUser.fullName,
        customerEmail: currentUser.email,
        customerPhone: currentUser.phone,
        items: cart,
        orderType,
        deliveryAddress: orderType === 'delivery' ? deliveryAddress : undefined,
        deliveryInstructions: orderType === 'delivery' ? deliveryInstructions : undefined,
        pickupTime: orderType === 'pickup' ? pickupTime : undefined,
        paymentMethod,
        subtotal: cartSubtotal,
        discount: cartDiscount,
        tax: cartTax,
        deliveryFee: orderType === 'pickup' ? 0 : cartDeliveryFee,
        totalAmount: orderType === 'pickup' ? cartTotal - cartDeliveryFee : cartTotal,
      });

      // Fire festive celebration confetti!
      confetti({
        particleCount: 100,
        spread: 70,
        origin: { y: 0.6 },
        colors: ['#f59e0b', '#d97706', '#78350f', '#10b981'],
      });

      onClose();
    } catch (err) {
      console.error(err);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-stone-950/85 backdrop-blur-md overflow-y-auto">
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 20 }}
          className="relative w-full max-w-3xl bg-stone-900 border border-amber-900/60 rounded-3xl shadow-2xl overflow-hidden my-8 p-6 text-stone-100 space-y-6 max-h-[90vh] flex flex-col"
        >
          {/* Header */}
          <div className="flex items-center justify-between border-b border-stone-800 pb-4 shrink-0">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-amber-600 flex items-center justify-center text-stone-950 font-bold">
                <ShoppingBag className="w-5 h-5" />
              </div>
              <div>
                <h3 className="font-serif text-2xl font-bold text-stone-100">Checkout & Payment</h3>
                <p className="text-stone-400 text-xs">Review your order details and payment method</p>
              </div>
            </div>

            <button
              onClick={onClose}
              className="p-2 rounded-full bg-stone-800 text-stone-400 hover:text-stone-100 hover:bg-stone-700 transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          <form onSubmit={handleCompleteOrder} className="flex-1 overflow-y-auto space-y-6 pr-1">
            {/* Order Type Toggle: Delivery vs Pickup */}
            <div className="space-y-2">
              <label className="text-xs font-semibold text-amber-300 uppercase tracking-wider block">
                Fulfillment Mode
              </label>
              <div className="grid grid-cols-2 gap-3">
                <button
                  type="button"
                  onClick={() => setOrderType('delivery')}
                  className={`p-4 rounded-2xl border flex items-center gap-3 text-left transition-all ${
                    orderType === 'delivery'
                      ? 'bg-amber-950/60 border-amber-500 text-amber-200 shadow-md font-bold'
                      : 'bg-stone-800/80 border-stone-700 text-stone-400 hover:border-stone-500'
                  }`}
                >
                  <Truck className="w-5 h-5 text-amber-400" />
                  <div>
                    <h4 className="text-xs font-bold text-stone-100">Express Delivery</h4>
                    <p className="text-[11px] text-stone-400">15-25 min • Doorstep</p>
                  </div>
                </button>

                <button
                  type="button"
                  onClick={() => setOrderType('pickup')}
                  className={`p-4 rounded-2xl border flex items-center gap-3 text-left transition-all ${
                    orderType === 'pickup'
                      ? 'bg-amber-950/60 border-amber-500 text-amber-200 shadow-md font-bold'
                      : 'bg-stone-800/80 border-stone-700 text-stone-400 hover:border-stone-500'
                  }`}
                >
                  <Clock className="w-5 h-5 text-amber-400" />
                  <div>
                    <h4 className="text-xs font-bold text-stone-100">Café Counter Pickup</h4>
                    <p className="text-[11px] text-stone-400">Ready in 10-15 min • No fee</p>
                  </div>
                </button>
              </div>
            </div>

            {/* Address / Pickup Time Details */}
            {orderType === 'delivery' ? (
              <div className="space-y-3 p-4 bg-stone-950/60 rounded-2xl border border-stone-800 text-xs">
                <div className="flex items-center gap-2 text-amber-400 font-semibold">
                  <MapPin className="w-4 h-4" />
                  <span>Delivery Address</span>
                </div>
                <input
                  type="text"
                  value={deliveryAddress}
                  onChange={(e) => setDeliveryAddress(e.target.value)}
                  placeholder="Enter full street address, apartment, city, zip"
                  className="w-full bg-stone-800 border border-stone-700 rounded-xl p-3 text-stone-100 focus:outline-none focus:border-amber-500"
                  required
                />
                <input
                  type="text"
                  value={deliveryInstructions}
                  onChange={(e) => setDeliveryInstructions(e.target.value)}
                  placeholder="Gate code, drop-off notes for courier..."
                  className="w-full bg-stone-800 border border-stone-700 rounded-xl p-3 text-stone-100 focus:outline-none focus:border-amber-500"
                />
              </div>
            ) : (
              <div className="p-4 bg-stone-950/60 rounded-2xl border border-stone-800 text-xs space-y-2">
                <div className="flex items-center gap-2 text-amber-400 font-semibold">
                  <Clock className="w-4 h-4" />
                  <span>Select Pickup Time</span>
                </div>
                <select
                  value={pickupTime}
                  onChange={(e) => setPickupTime(e.target.value)}
                  className="w-full bg-stone-800 border border-stone-700 rounded-xl p-3 text-stone-100 focus:outline-none focus:border-amber-500"
                >
                  <option value="As soon as possible (10-15 mins)">As soon as possible (10-15 mins)</option>
                  <option value="In 30 minutes">In 30 minutes</option>
                  <option value="In 45 minutes">In 45 minutes</option>
                  <option value="In 1 hour">In 1 hour</option>
                </select>
              </div>
            )}

            {/* Payment Method Selector */}
            <div className="space-y-3">
              <label className="text-xs font-semibold text-amber-300 uppercase tracking-wider block">
                Payment Method
              </label>

              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                <button
                  type="button"
                  onClick={() => setPaymentMethod('credit_card')}
                  className={`p-3 rounded-xl border text-xs font-semibold flex flex-col items-center gap-1.5 transition-all ${
                    paymentMethod === 'credit_card'
                      ? 'bg-amber-600/20 border-amber-500 text-amber-300'
                      : 'bg-stone-800 border-stone-700 text-stone-400 hover:border-stone-500'
                  }`}
                >
                  <CreditCard className="w-4 h-4" />
                  <span>Card</span>
                </button>

                <button
                  type="button"
                  onClick={() => setPaymentMethod('apple_pay')}
                  className={`p-3 rounded-xl border text-xs font-semibold flex flex-col items-center gap-1.5 transition-all ${
                    paymentMethod === 'apple_pay'
                      ? 'bg-amber-600/20 border-amber-500 text-amber-300'
                      : 'bg-stone-800 border-stone-700 text-stone-400 hover:border-stone-500'
                  }`}
                >
                  <Smartphone className="w-4 h-4" />
                  <span>Apple Pay</span>
                </button>

                <button
                  type="button"
                  onClick={() => setPaymentMethod('google_pay')}
                  className={`p-3 rounded-xl border text-xs font-semibold flex flex-col items-center gap-1.5 transition-all ${
                    paymentMethod === 'google_pay'
                      ? 'bg-amber-600/20 border-amber-500 text-amber-300'
                      : 'bg-stone-800 border-stone-700 text-stone-400 hover:border-stone-500'
                  }`}
                >
                  <Smartphone className="w-4 h-4" />
                  <span>Google Pay</span>
                </button>

                <button
                  type="button"
                  onClick={() => setPaymentMethod('cash_on_delivery')}
                  className={`p-3 rounded-xl border text-xs font-semibold flex flex-col items-center gap-1.5 transition-all ${
                    paymentMethod === 'cash_on_delivery'
                      ? 'bg-amber-600/20 border-amber-500 text-amber-300'
                      : 'bg-stone-800 border-stone-700 text-stone-400 hover:border-stone-500'
                  }`}
                >
                  <DollarSign className="w-4 h-4" />
                  <span>Cash on Delivery</span>
                </button>
              </div>

              {/* Card Inputs Simulation */}
              {paymentMethod === 'credit_card' && (
                <div className="p-4 bg-stone-950/80 rounded-2xl border border-stone-800 space-y-3 text-xs">
                  <div className="flex items-center justify-between text-stone-400">
                    <span className="font-semibold text-stone-200">Encrypted Card Payment</span>
                    <Lock className="w-3.5 h-3.5 text-amber-400" />
                  </div>

                  <div>
                    <label className="text-[10px] text-stone-400 block mb-1">Card Number</label>
                    <input
                      type="text"
                      value={cardNumber}
                      onChange={(e) => setCardNumber(e.target.value)}
                      className="w-full bg-stone-800 border border-stone-700 rounded-xl p-2.5 text-stone-100 font-mono focus:outline-none focus:border-amber-500"
                    />
                  </div>

                  <div className="grid grid-cols-3 gap-2">
                    <div className="col-span-1">
                      <label className="text-[10px] text-stone-400 block mb-1">Expires</label>
                      <input
                        type="text"
                        value={cardExp}
                        onChange={(e) => setCardExp(e.target.value)}
                        className="w-full bg-stone-800 border border-stone-700 rounded-xl p-2.5 text-stone-100 font-mono text-center focus:outline-none focus:border-amber-500"
                      />
                    </div>
                    <div className="col-span-1">
                      <label className="text-[10px] text-stone-400 block mb-1">CVC</label>
                      <input
                        type="text"
                        value={cardCvc}
                        onChange={(e) => setCardCvc(e.target.value)}
                        className="w-full bg-stone-800 border border-stone-700 rounded-xl p-2.5 text-stone-100 font-mono text-center focus:outline-none focus:border-amber-500"
                      />
                    </div>
                    <div className="col-span-1">
                      <label className="text-[10px] text-stone-400 block mb-1">Cardholder Name</label>
                      <input
                        type="text"
                        value={cardName}
                        onChange={(e) => setCardName(e.target.value)}
                        className="w-full bg-stone-800 border border-stone-700 rounded-xl p-2.5 text-stone-100 focus:outline-none focus:border-amber-500"
                      />
                    </div>
                  </div>
                </div>
              )}
            </div>

            {/* Final Cost Breakdown */}
            <div className="p-4 bg-amber-950/20 border border-amber-800/40 rounded-2xl space-y-2 text-xs">
              <h4 className="font-semibold text-amber-200">Order Summary ({cart.length} items)</h4>
              <div className="flex justify-between text-stone-300">
                <span>Subtotal</span>
                <span>${cartSubtotal.toFixed(2)}</span>
              </div>
              {cartDiscount > 0 && (
                <div className="flex justify-between text-amber-400">
                  <span>Discount Savings</span>
                  <span>-${cartDiscount.toFixed(2)}</span>
                </div>
              )}
              <div className="flex justify-between text-stone-300">
                <span>Sales Tax</span>
                <span>${cartTax.toFixed(2)}</span>
              </div>
              <div className="flex justify-between text-stone-300">
                <span>Delivery Charge</span>
                <span>{orderType === 'pickup' ? '$0.00 (Pickup)' : `$${cartDeliveryFee.toFixed(2)}`}</span>
              </div>
              <div className="flex justify-between text-sm font-bold text-amber-100 pt-2 border-t border-amber-900/40">
                <span>Total Amount Due</span>
                <span className="text-amber-300">${(orderType === 'pickup' ? cartTotal - cartDeliveryFee : cartTotal).toFixed(2)}</span>
              </div>
            </div>

            {/* Confirm CTA */}
            <button
              type="submit"
              disabled={submitting}
              className="w-full py-4 rounded-2xl bg-gradient-to-r from-amber-600 to-amber-700 hover:from-amber-500 hover:to-amber-600 text-stone-950 font-bold text-sm sm:text-base shadow-xl flex items-center justify-center gap-2 transition-all"
            >
              <ShieldCheck className="w-5 h-5 text-stone-950" />
              <span>Confirm & Pay ${(orderType === 'pickup' ? cartTotal - cartDeliveryFee : cartTotal).toFixed(2)}</span>
            </button>
          </form>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};
