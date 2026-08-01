import React from 'react';
import { Download, FileText, TrendingUp, DollarSign } from 'lucide-react';
import { useApp } from '../../context/AppContext';

export const AdminReports: React.FC = () => {
  const { showToast } = useApp();

  const handleDownload = (reportName: string) => {
    showToast('Report Exported', `${reportName} downloaded as CSV.`, 'success');
  };

  return (
    <div className="space-y-6 text-xs text-stone-200">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        
        <div className="p-5 rounded-2xl bg-stone-800/80 border border-stone-700 space-y-3">
          <FileText className="w-6 h-6 text-amber-400" />
          <h4 className="font-serif text-base font-bold text-stone-100">Daily Sales Summary</h4>
          <p className="text-stone-400 text-xs">Full breakdown of daily revenue, payment methods, and tax reports.</p>
          <button
            onClick={() => handleDownload('Daily_Sales_Report.csv')}
            className="w-full py-2 rounded-xl bg-amber-600/30 hover:bg-amber-600/50 text-amber-300 font-bold border border-amber-600/40 flex items-center justify-center gap-1.5"
          >
            <Download className="w-3.5 h-3.5" /> Export CSV
          </button>
        </div>

        <div className="p-5 rounded-2xl bg-stone-800/80 border border-stone-700 space-y-3">
          <FileText className="w-6 h-6 text-amber-400" />
          <h4 className="font-serif text-base font-bold text-stone-100">Best Sellers & Inventory</h4>
          <p className="text-stone-400 text-xs">Product popularity ranking, ingredient consumption, and restock alerts.</p>
          <button
            onClick={() => handleDownload('Inventory_Report.csv')}
            className="w-full py-2 rounded-xl bg-amber-600/30 hover:bg-amber-600/50 text-amber-300 font-bold border border-amber-600/40 flex items-center justify-center gap-1.5"
          >
            <Download className="w-3.5 h-3.5" /> Export CSV
          </button>
        </div>

        <div className="p-5 rounded-2xl bg-stone-800/80 border border-stone-700 space-y-3">
          <FileText className="w-6 h-6 text-amber-400" />
          <h4 className="font-serif text-base font-bold text-stone-100">Customer Analytics</h4>
          <p className="text-stone-400 text-xs">Lifetime customer value, repeat order frequencies, and coupon usage.</p>
          <button
            onClick={() => handleDownload('Customer_Analytics.csv')}
            className="w-full py-2 rounded-xl bg-amber-600/30 hover:bg-amber-600/50 text-amber-300 font-bold border border-amber-600/40 flex items-center justify-center gap-1.5"
          >
            <Download className="w-3.5 h-3.5" /> Export CSV
          </button>
        </div>

      </div>
    </div>
  );
};
