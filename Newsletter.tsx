import React from 'react';
import { Tag, Copy, Sparkles, Check } from 'lucide-react';
import { useApp } from '../context/AppContext';

export const PromotionsBanner: React.FC = () => {
  const { coupons, showToast } = useApp();
  const [copiedCode, setCopiedCode] = React.useState<string | null>(null);

  const handleCopy = (code: string) => {
    navigator.clipboard.writeText(code);
    setCopiedCode(code);
    showToast('Code Copied!', `Coupon code ${code} copied to clipboard.`, 'success');
    setTimeout(() => setCopiedCode(null), 2500);
  };

  return (
    <section className="py-12 bg-stone-950 border-t border-stone-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <span className="text-xs font-semibold text-amber-400 uppercase tracking-widest block">
              Special Offers & Coupons
            </span>
            <h2 className="font-serif text-2xl font-bold text-stone-100">Exclusive Cafe Deals</h2>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {coupons.map((coupon) => (
            <div
              key={coupon.code}
              className="p-5 rounded-2xl bg-gradient-to-br from-stone-900 to-amber-950/40 border border-amber-800/50 shadow-lg flex flex-col justify-between space-y-3 relative overflow-hidden"
            >
              <div className="space-y-1">
                <div className="flex items-center justify-between">
                  <span className="px-2.5 py-0.5 rounded-full bg-amber-500/20 text-amber-300 text-[10px] font-bold uppercase tracking-wider border border-amber-600/30">
                    Active Deal
                  </span>
                  <Tag className="w-4 h-4 text-amber-400" />
                </div>
                <h3 className="font-serif text-xl font-bold text-amber-200">{coupon.code}</h3>
                <p className="text-xs text-stone-300 leading-relaxed">{coupon.description}</p>
                <p className="text-[10px] text-stone-500">Min purchase: ${coupon.minPurchase.toFixed(2)}</p>
              </div>

              <button
                onClick={() => handleCopy(coupon.code)}
                className="w-full py-2.5 rounded-xl bg-amber-600 hover:bg-amber-500 text-stone-950 font-bold text-xs flex items-center justify-center gap-2 transition-colors shadow-md"
              >
                {copiedCode === coupon.code ? (
                  <>
                    <Check className="w-4 h-4 text-stone-950" />
                    <span>Copied!</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-4 h-4" />
                    <span>Copy Promo Code</span>
                  </>
                )}
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
