import React, { useState } from 'react';
import { Tag, Plus, CheckCircle2 } from 'lucide-react';
import { useApp } from '../../context/AppContext';

export const AdminPromotions: React.FC = () => {
  const { coupons, addCoupon } = useApp();

  const [code, setCode] = useState('');
  const [description, setDescription] = useState('');
  const [discountType, setDiscountType] = useState<'percentage' | 'fixed' | 'free_shipping'>('percentage');
  const [discountValue, setDiscountValue] = useState('15');
  const [minPurchase, setMinPurchase] = useState('15');

  const handleCreateCoupon = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!code) return;

    await addCoupon({
      code: code.toUpperCase().trim(),
      description,
      discountType,
      discountValue: parseFloat(discountValue) || 10,
      minPurchase: parseFloat(minPurchase) || 0,
      expiresAt: '2026-12-31',
      isActive: true,
    });

    setCode('');
    setDescription('');
  };

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        
        {/* Coupon Form */}
        <div className="lg:col-span-5 p-6 rounded-3xl bg-stone-800/80 border border-stone-700/80 space-y-4 text-xs">
          <h3 className="font-serif text-lg font-bold text-amber-200">Create Promotional Coupon</h3>

          <form onSubmit={handleCreateCoupon} className="space-y-3">
            <div>
              <label className="text-stone-300 block mb-1">Coupon Code</label>
              <input
                type="text"
                value={code}
                onChange={(e) => setCode(e.target.value)}
                placeholder="E.g., SUMMER20"
                className="w-full bg-stone-900 border border-stone-700 rounded-xl p-2.5 text-stone-100 uppercase font-mono font-bold"
                required
              />
            </div>

            <div>
              <label className="text-stone-300 block mb-1">Description</label>
              <input
                type="text"
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                placeholder="20% discount on orders over $20"
                className="w-full bg-stone-900 border border-stone-700 rounded-xl p-2.5 text-stone-100"
                required
              />
            </div>

            <div className="grid grid-cols-2 gap-2">
              <div>
                <label className="text-stone-300 block mb-1">Type</label>
                <select
                  value={discountType}
                  onChange={(e) => setDiscountType(e.target.value as any)}
                  className="w-full bg-stone-900 border border-stone-700 rounded-xl p-2.5 text-stone-100"
                >
                  <option value="percentage">Percentage (%)</option>
                  <option value="fixed">Fixed Dollar ($)</option>
                  <option value="free_shipping">Free Delivery</option>
                </select>
              </div>

              <div>
                <label className="text-stone-300 block mb-1">Discount Value</label>
                <input
                  type="number"
                  value={discountValue}
                  onChange={(e) => setDiscountValue(e.target.value)}
                  className="w-full bg-stone-900 border border-stone-700 rounded-xl p-2.5 text-stone-100"
                  required
                />
              </div>
            </div>

            <div>
              <label className="text-stone-300 block mb-1">Min Order Amount ($)</label>
              <input
                type="number"
                value={minPurchase}
                onChange={(e) => setMinPurchase(e.target.value)}
                className="w-full bg-stone-900 border border-stone-700 rounded-xl p-2.5 text-stone-100"
              />
            </div>

            <button
              type="submit"
              className="w-full py-3 rounded-xl bg-amber-600 hover:bg-amber-500 text-stone-950 font-bold flex items-center justify-center gap-1.5 shadow-lg"
            >
              <Plus className="w-4 h-4" /> Activate Coupon
            </button>
          </form>
        </div>

        {/* Coupon List */}
        <div className="lg:col-span-7 p-6 rounded-3xl bg-stone-800/80 border border-stone-700/80 space-y-4 text-xs">
          <h3 className="font-serif text-lg font-bold text-stone-100">Active Coupons</h3>

          <div className="space-y-3">
            {coupons.map((c) => (
              <div key={c.code} className="p-4 rounded-2xl bg-stone-900 border border-stone-800 flex items-center justify-between">
                <div>
                  <span className="font-mono font-bold text-amber-300 text-sm block">{c.code}</span>
                  <p className="text-stone-300">{c.description}</p>
                  <p className="text-[10px] text-stone-500">Min purchase: ${c.minPurchase.toFixed(2)}</p>
                </div>
                <span className="px-2.5 py-1 rounded-full bg-emerald-500/20 text-emerald-300 font-bold uppercase text-[10px]">
                  Active
                </span>
              </div>
            ))}
          </div>
        </div>

      </div>
    </div>
  );
};
