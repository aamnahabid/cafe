import React, { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import {
  Clock,
  CheckCircle2,
  ChefHat,
  Truck,
  PackageCheck,
  Phone,
  Printer,
  MapPin,
  Coffee,
  ArrowLeft,
  ChevronRight,
  AlertCircle,
  RotateCw,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { OrderStatus, Order } from '../types';

export const OrderTracking: React.FC = () => {
  const { orders, activeTrackingOrder, setActiveTrackingOrder, updateOrderStatus, setCurrentView } = useApp();

  const currentOrder = activeTrackingOrder || orders[0];

  const [timeLeftSeconds, setTimeLeftSeconds] = useState(1200); // 20 minutes countdown

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeftSeconds((prev) => (prev > 0 ? prev - 1 : 0));
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  if (!currentOrder) {
    return (
      <div className="py-20 text-center max-w-xl mx-auto px-4 text-stone-300 space-y-4">
        <Coffee className="w-12 h-12 text-amber-500 mx-auto" />
        <h3 className="font-serif text-2xl font-bold text-stone-100">No active orders found</h3>
        <p className="text-xs text-stone-400">Place an order from our menu to track preparation and delivery live.</p>
        <button
          onClick={() => setCurrentView('menu')}
          className="px-6 py-2.5 rounded-full bg-amber-600 hover:bg-amber-500 text-stone-950 font-bold text-xs"
        >
          Explore Menu
        </button>
      </div>
    );
  }

  const steps: { key: OrderStatus; label: string; icon: React.ReactNode; desc: string }[] = [
    {
      key: 'received',
      label: 'Order Received',
      icon: <Clock className="w-5 h-5" />,
      desc: 'Order sent to café POS',
    },
    {
      key: 'confirmed',
      label: 'Confirmed',
      icon: <CheckCircle2 className="w-5 h-5" />,
      desc: 'Barista accepted order',
    },
    {
      key: 'preparing',
      label: 'Preparing',
      icon: <ChefHat className="w-5 h-5" />,
      desc: 'Grinding beans & baking pastries',
    },
    {
      key: 'out_for_delivery',
      label: currentOrder.orderType === 'pickup' ? 'Ready for Pickup' : 'Out for Delivery',
      icon: <Truck className="w-5 h-5" />,
      desc: currentOrder.orderType === 'pickup' ? 'Waiting at front counter' : 'Courier on the way',
    },
    {
      key: 'delivered',
      label: currentOrder.orderType === 'pickup' ? 'Completed' : 'Delivered',
      icon: <PackageCheck className="w-5 h-5" />,
      desc: 'Enjoy your artisan coffee!',
    },
  ];

  const getStepIndex = (status: OrderStatus) => {
    switch (status) {
      case 'received':
        return 0;
      case 'confirmed':
        return 1;
      case 'preparing':
        return 2;
      case 'ready':
      case 'out_for_delivery':
        return 3;
      case 'delivered':
        return 4;
      default:
        return 0;
    }
  };

  const currentStepIdx = getStepIndex(currentOrder.orderStatus);

  const handleSimulateNextStatus = () => {
    const nextSteps: OrderStatus[] = ['received', 'confirmed', 'preparing', 'out_for_delivery', 'delivered'];
    const nextIdx = Math.min(nextSteps.length - 1, currentStepIdx + 1);
    updateOrderStatus(currentOrder.id, nextSteps[nextIdx]);
  };

  const handlePrintInvoice = () => {
    window.print();
  };

  const formatCountdown = (totalSec: number) => {
    const m = Math.floor(totalSec / 60);
    const s = totalSec % 60;
    return `${m.toString().padStart(2, '0')}:${s.toString().padStart(2, '0')}`;
  };

  return (
    <div className="py-12 bg-stone-900 text-stone-100 min-h-screen">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        
        {/* Top Header */}
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 border-b border-stone-800 pb-6">
          <div>
            <button
              onClick={() => setCurrentView('menu')}
              className="text-xs text-amber-400 hover:text-amber-300 flex items-center gap-1 mb-2 font-medium"
            >
              <ArrowLeft className="w-3.5 h-3.5" /> Back to Menu
            </button>
            <h1 className="font-serif text-3xl font-bold text-stone-100 flex items-center gap-3">
              <span>Order Tracking</span>
              <span className="text-xs px-3 py-1 rounded-full bg-amber-500/20 text-amber-300 font-mono font-bold border border-amber-600/30">
                #{currentOrder.orderNumber}
              </span>
            </h1>
          </div>

          {/* Printable Receipt & Demo Advance Button */}
          <div className="flex items-center gap-2">
            <button
              onClick={handleSimulateNextStatus}
              className="px-3.5 py-2 rounded-xl bg-amber-600/30 hover:bg-amber-600/50 text-amber-300 font-semibold text-xs border border-amber-600/40 flex items-center gap-1.5 transition-colors"
              title="Advance status for demo testing"
            >
              <RotateCw className="w-3.5 h-3.5" />
              <span>Simulate Next Step</span>
            </button>

            <button
              onClick={handlePrintInvoice}
              className="px-3.5 py-2 rounded-xl bg-stone-800 hover:bg-stone-700 text-stone-200 font-medium text-xs border border-stone-700 flex items-center gap-1.5 transition-colors"
            >
              <Printer className="w-3.5 h-3.5 text-amber-400" />
              <span>Print Invoice</span>
            </button>
          </div>
        </div>

        {/* Live Countdown & Driver Banner */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="md:col-span-2 p-6 rounded-3xl bg-gradient-to-br from-amber-950/70 via-stone-900 to-stone-950 border border-amber-800/60 shadow-xl flex items-center justify-between">
            <div>
              <span className="text-xs font-semibold text-amber-400 uppercase tracking-widest block mb-1">
                Estimated Delivery Arrival
              </span>
              <h3 className="font-serif text-3xl font-extrabold text-amber-100">
                {currentOrder.orderStatus === 'delivered' ? 'Delivered!' : currentOrder.estimatedDeliveryTime}
              </h3>
              <p className="text-xs text-stone-400 mt-1">
                {currentOrder.orderStatus === 'delivered'
                  ? 'Your order was successfully delivered. Enjoy!'
                  : `Approx. ${formatCountdown(timeLeftSeconds)} minutes remaining`}
              </p>
            </div>

            <div className="w-16 h-16 rounded-2xl bg-amber-500 text-stone-950 flex items-center justify-center font-extrabold shadow-lg shrink-0">
              <Clock className="w-8 h-8" />
            </div>
          </div>

          {/* Driver Contact Box */}
          <div className="p-6 rounded-3xl bg-stone-800/80 border border-stone-700/80 flex flex-col justify-between space-y-3">
            <span className="text-xs font-semibold text-stone-400 uppercase tracking-wider block">
              Assigned Courier
            </span>
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-amber-600 flex items-center justify-center text-stone-950 font-bold text-sm">
                {currentOrder.driverName?.charAt(0) || 'L'}
              </div>
              <div>
                <h4 className="font-bold text-sm text-stone-100">{currentOrder.driverName || 'Liam O\'Connor'}</h4>
                <p className="text-[11px] text-emerald-400 font-medium">Verified Courier • Toyota Prius</p>
              </div>
            </div>
            <a
              href={`tel:${currentOrder.driverPhone || '+15553217788'}`}
              className="w-full py-2 rounded-xl bg-stone-700 hover:bg-stone-600 text-amber-300 font-semibold text-xs flex items-center justify-center gap-2 transition-colors"
            >
              <Phone className="w-3.5 h-3.5" /> Call Driver
            </a>
          </div>
        </div>

        {/* Stepper Progress Bar */}
        <div className="p-8 rounded-3xl bg-stone-800/60 border border-stone-700/80 shadow-xl space-y-8">
          <h3 className="font-serif text-xl font-bold text-amber-200">Live Status Tracker</h3>

          <div className="relative flex flex-col md:flex-row items-start md:items-center justify-between gap-6 md:gap-2">
            {/* Horizontal Line for Desktop */}
            <div className="hidden md:block absolute top-6 left-8 right-8 h-1 bg-stone-700 -z-0">
              <div
                className="h-full bg-amber-500 transition-all duration-500"
                style={{ width: `${(currentStepIdx / (steps.length - 1)) * 100}%` }}
              />
            </div>

            {steps.map((step, idx) => {
              const isDone = idx <= currentStepIdx;
              const isCurrent = idx === currentStepIdx;

              return (
                <div key={step.key} className="relative z-10 flex md:flex-col items-center gap-4 md:gap-2 text-left md:text-center flex-1">
                  <div
                    className={`w-12 h-12 rounded-2xl flex items-center justify-center font-bold transition-all shadow-md ${
                      isCurrent
                        ? 'bg-amber-500 text-stone-950 ring-4 ring-amber-500/30 scale-110'
                        : isDone
                        ? 'bg-amber-700 text-stone-100'
                        : 'bg-stone-800 text-stone-500 border border-stone-700'
                    }`}
                  >
                    {step.icon}
                  </div>

                  <div>
                    <h4 className={`text-xs font-bold ${isDone ? 'text-amber-200' : 'text-stone-400'}`}>
                      {step.label}
                    </h4>
                    <p className="text-[11px] text-stone-500 hidden sm:block max-w-[120px] mx-auto">
                      {step.desc}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Order Details & Receipt Breakdown */}
        <div className="p-8 rounded-3xl bg-stone-800/60 border border-stone-700/80 shadow-xl space-y-6">
          <h3 className="font-serif text-xl font-bold text-stone-100">Order Items</h3>

          <div className="divide-y divide-stone-700/60 text-xs">
            {currentOrder.items.map((item) => (
              <div key={item.id} className="py-3 flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <img
                    src={item.product.image}
                    alt={item.product.name}
                    className="w-12 h-12 rounded-xl object-cover shrink-0 bg-stone-950"
                  />
                  <div>
                    <h5 className="font-bold text-stone-200">{item.product.name} x{item.quantity}</h5>
                    {item.selectedOptions && (
                      <p className="text-[11px] text-stone-400">
                        {item.selectedOptions.milk} • {item.selectedOptions.sugar}
                      </p>
                    )}
                  </div>
                </div>
                <span className="font-bold text-amber-300 text-sm">${item.totalPrice.toFixed(2)}</span>
              </div>
            ))}
          </div>

          <div className="pt-4 border-t border-stone-700/80 space-y-1.5 text-xs text-stone-300 max-w-sm ml-auto">
            <div className="flex justify-between">
              <span>Subtotal</span>
              <span>${currentOrder.subtotal.toFixed(2)}</span>
            </div>
            {currentOrder.discount > 0 && (
              <div className="flex justify-between text-amber-400 font-semibold">
                <span>Discount ({currentOrder.couponCode || 'Promo'})</span>
                <span>-${currentOrder.discount.toFixed(2)}</span>
              </div>
            )}
            <div className="flex justify-between">
              <span>Sales Tax</span>
              <span>${currentOrder.tax.toFixed(2)}</span>
            </div>
            <div className="flex justify-between">
              <span>Delivery Fee</span>
              <span>${currentOrder.deliveryFee.toFixed(2)}</span>
            </div>
            <div className="flex justify-between font-serif text-base font-bold text-amber-100 pt-2 border-t border-stone-700">
              <span>Total Paid</span>
              <span className="text-amber-300">${currentOrder.totalAmount.toFixed(2)}</span>
            </div>
          </div>
        </div>

        {/* Switch Order History Bar */}
        {orders.length > 1 && (
          <div className="p-6 rounded-3xl bg-stone-800/40 border border-stone-700/60 space-y-3">
            <h4 className="text-xs font-semibold text-stone-400 uppercase tracking-wider">Your Recent Orders</h4>
            <div className="flex flex-wrap gap-2">
              {orders.map((ord) => (
                <button
                  key={ord.id}
                  onClick={() => setActiveTrackingOrder(ord)}
                  className={`px-3.5 py-2 rounded-xl border text-xs font-semibold transition-all ${
                    currentOrder.id === ord.id
                      ? 'bg-amber-600/30 border-amber-500 text-amber-300'
                      : 'bg-stone-800 border-stone-700 text-stone-400 hover:border-stone-500'
                  }`}
                >
                  #{ord.orderNumber} (${ord.totalAmount.toFixed(2)})
                </button>
              ))}
            </div>
          </div>
        )}

      </div>
    </div>
  );
};
