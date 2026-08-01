import React, { useState } from 'react';
import {
  LayoutDashboard,
  Coffee,
  ShoppingBag,
  Users,
  Tag,
  BarChart3,
  ShieldCheck,
  ArrowLeft,
} from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { AdminOverview } from './AdminOverview';
import { AdminProducts } from './AdminProducts';
import { AdminOrders } from './AdminOrders';
import { AdminCustomers } from './AdminCustomers';
import { AdminPromotions } from './AdminPromotions';
import { AdminReports } from './AdminReports';

export const AdminDashboard: React.FC = () => {
  const { setCurrentView } = useApp();

  const [activeTab, setActiveTab] = useState<'overview' | 'products' | 'orders' | 'customers' | 'promotions' | 'reports'>('overview');

  return (
    <div className="py-10 bg-stone-900 text-stone-100 min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        
        {/* Top Header */}
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 border-b border-stone-800 pb-6">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-2xl bg-amber-600 flex items-center justify-center text-stone-950 font-bold shadow-lg shadow-amber-950/50">
              <ShieldCheck className="w-6 h-6" />
            </div>
            <div>
              <h1 className="font-serif text-3xl font-bold text-stone-100">Café Operations & Admin</h1>
              <p className="text-stone-400 text-xs">Manage menu catalog, live kitchen orders, customers, and business reports</p>
            </div>
          </div>

          <button
            onClick={() => setCurrentView('home')}
            className="px-4 py-2 rounded-xl bg-stone-800 hover:bg-stone-700 text-amber-300 font-semibold text-xs border border-stone-700 flex items-center gap-1.5 transition-colors"
          >
            <ArrowLeft className="w-4 h-4" /> Exit Admin View
          </button>
        </div>

        {/* Tab Buttons Bar */}
        <div className="flex items-center gap-2 overflow-x-auto pb-2 border-b border-stone-800 text-xs font-semibold">
          <button
            onClick={() => setActiveTab('overview')}
            className={`px-4 py-2.5 rounded-xl transition-all flex items-center gap-2 shrink-0 ${
              activeTab === 'overview'
                ? 'bg-amber-600 text-stone-950 font-bold shadow-md'
                : 'bg-stone-800 text-stone-400 hover:text-stone-200'
            }`}
          >
            <LayoutDashboard className="w-4 h-4" /> Overview
          </button>

          <button
            onClick={() => setActiveTab('products')}
            className={`px-4 py-2.5 rounded-xl transition-all flex items-center gap-2 shrink-0 ${
              activeTab === 'products'
                ? 'bg-amber-600 text-stone-950 font-bold shadow-md'
                : 'bg-stone-800 text-stone-400 hover:text-stone-200'
            }`}
          >
            <Coffee className="w-4 h-4" /> Products Catalog
          </button>

          <button
            onClick={() => setActiveTab('orders')}
            className={`px-4 py-2.5 rounded-xl transition-all flex items-center gap-2 shrink-0 ${
              activeTab === 'orders'
                ? 'bg-amber-600 text-stone-950 font-bold shadow-md'
                : 'bg-stone-800 text-stone-400 hover:text-stone-200'
            }`}
          >
            <ShoppingBag className="w-4 h-4" /> Order Management
          </button>

          <button
            onClick={() => setActiveTab('customers')}
            className={`px-4 py-2.5 rounded-xl transition-all flex items-center gap-2 shrink-0 ${
              activeTab === 'customers'
                ? 'bg-amber-600 text-stone-950 font-bold shadow-md'
                : 'bg-stone-800 text-stone-400 hover:text-stone-200'
            }`}
          >
            <Users className="w-4 h-4" /> Customers
          </button>

          <button
            onClick={() => setActiveTab('promotions')}
            className={`px-4 py-2.5 rounded-xl transition-all flex items-center gap-2 shrink-0 ${
              activeTab === 'promotions'
                ? 'bg-amber-600 text-stone-950 font-bold shadow-md'
                : 'bg-stone-800 text-stone-400 hover:text-stone-200'
            }`}
          >
            <Tag className="w-4 h-4" /> Promotions
          </button>

          <button
            onClick={() => setActiveTab('reports')}
            className={`px-4 py-2.5 rounded-xl transition-all flex items-center gap-2 shrink-0 ${
              activeTab === 'reports'
                ? 'bg-amber-600 text-stone-950 font-bold shadow-md'
                : 'bg-stone-800 text-stone-400 hover:text-stone-200'
            }`}
          >
            <BarChart3 className="w-4 h-4" /> Reports & Analytics
          </button>
        </div>

        {/* Tab Body */}
        <div>
          {activeTab === 'overview' && <AdminOverview />}
          {activeTab === 'products' && <AdminProducts />}
          {activeTab === 'orders' && <AdminOrders />}
          {activeTab === 'customers' && <AdminCustomers />}
          {activeTab === 'promotions' && <AdminPromotions />}
          {activeTab === 'reports' && <AdminReports />}
        </div>

      </div>
    </div>
  );
};
