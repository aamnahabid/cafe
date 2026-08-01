import React from 'react';
import { DollarSign, ShoppingBag, Users, Coffee, TrendingUp } from 'lucide-react';
import { ResponsiveContainer, LineChart, Line, XAxis, YAxis, Tooltip, CartesianGrid, PieChart, Pie, Cell } from 'recharts';
import { useApp } from '../../context/AppContext';

export const AdminOverview: React.FC = () => {
  const { orders, products, currentUser } = useApp();

  const totalSalesRevenue = orders.reduce((sum, o) => sum + o.totalAmount, 0);
  const totalOrdersCount = orders.length;
  const pendingOrdersCount = orders.filter((o) => o.orderStatus !== 'delivered' && o.orderStatus !== 'cancelled').length;

  // Chart data for daily sales
  const salesData = [
    { day: 'Mon', sales: 420, orders: 18 },
    { day: 'Tue', sales: 580, orders: 24 },
    { day: 'Wed', sales: 650, orders: 28 },
    { day: 'Thu', sales: 710, orders: 32 },
    { day: 'Fri', sales: 980, orders: 45 },
    { day: 'Sat', sales: 1250, orders: 58 },
    { day: 'Sun', sales: 1100, orders: 52 },
  ];

  // Category sales pie chart data
  const categoryData = [
    { name: 'Coffee & Espresso', value: 45, color: '#f59e0b' },
    { name: 'Cakes & Bakery', value: 25, color: '#d97706' },
    { name: 'Sandwiches', value: 18, color: '#10b981' },
    { name: 'Cold Drinks', value: 12, color: '#3b82f6' },
  ];

  return (
    <div className="space-y-6">
      {/* Top KPI Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        
        <div className="p-5 rounded-2xl bg-stone-800/80 border border-stone-700/80 space-y-2">
          <div className="flex items-center justify-between text-stone-400">
            <span className="text-xs font-semibold uppercase tracking-wider">Total Sales Revenue</span>
            <div className="p-2 rounded-xl bg-amber-500/20 text-amber-400">
              <DollarSign className="w-5 h-5" />
            </div>
          </div>
          <h3 className="font-serif text-2xl font-bold text-amber-200">${(totalSalesRevenue + 2840.50).toFixed(2)}</h3>
          <p className="text-[11px] text-emerald-400 font-medium flex items-center gap-1">
            <TrendingUp className="w-3 h-3" /> +18.4% from last week
          </p>
        </div>

        <div className="p-5 rounded-2xl bg-stone-800/80 border border-stone-700/80 space-y-2">
          <div className="flex items-center justify-between text-stone-400">
            <span className="text-xs font-semibold uppercase tracking-wider">Total Orders</span>
            <div className="p-2 rounded-xl bg-amber-500/20 text-amber-400">
              <ShoppingBag className="w-5 h-5" />
            </div>
          </div>
          <h3 className="font-serif text-2xl font-bold text-stone-100">{totalOrdersCount + 142}</h3>
          <p className="text-[11px] text-stone-400">{pendingOrdersCount} currently active in kitchen</p>
        </div>

        <div className="p-5 rounded-2xl bg-stone-800/80 border border-stone-700/80 space-y-2">
          <div className="flex items-center justify-between text-stone-400">
            <span className="text-xs font-semibold uppercase tracking-wider">Active Customers</span>
            <div className="p-2 rounded-xl bg-amber-500/20 text-amber-400">
              <Users className="w-5 h-5" />
            </div>
          </div>
          <h3 className="font-serif text-2xl font-bold text-stone-100">1,280</h3>
          <p className="text-[11px] text-emerald-400 font-medium">+34 new signups today</p>
        </div>

        <div className="p-5 rounded-2xl bg-stone-800/80 border border-stone-700/80 space-y-2">
          <div className="flex items-center justify-between text-stone-400">
            <span className="text-xs font-semibold uppercase tracking-wider">Menu Catalog</span>
            <div className="p-2 rounded-xl bg-amber-500/20 text-amber-400">
              <Coffee className="w-5 h-5" />
            </div>
          </div>
          <h3 className="font-serif text-2xl font-bold text-stone-100">{products.length} Products</h3>
          <p className="text-[11px] text-stone-400">All available in kitchen stock</p>
        </div>

      </div>

      {/* Analytics Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        
        {/* Weekly Revenue Line Chart */}
        <div className="lg:col-span-8 p-6 rounded-3xl bg-stone-800/80 border border-stone-700/80 space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="font-serif text-lg font-bold text-stone-100">Revenue Trend (This Week)</h3>
              <p className="text-xs text-stone-400">Daily sales breakdown in USD ($)</p>
            </div>
          </div>

          <div className="h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={salesData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#44403c" />
                <XAxis dataKey="day" stroke="#a8a29e" fontSize={12} />
                <YAxis stroke="#a8a29e" fontSize={12} />
                <Tooltip
                  contentStyle={{ backgroundColor: '#1c1917', borderColor: '#78350f', borderRadius: '12px' }}
                />
                <Line type="monotone" dataKey="sales" stroke="#f59e0b" strokeWidth={3} dot={{ fill: '#f59e0b' }} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Category Breakdown Pie Chart */}
        <div className="lg:col-span-4 p-6 rounded-3xl bg-stone-800/80 border border-stone-700/80 space-y-4">
          <h3 className="font-serif text-lg font-bold text-stone-100">Category Share</h3>

          <div className="h-52 w-full flex items-center justify-center">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie data={categoryData} dataKey="value" nameKey="name" cx="50%" cy="50%" outerRadius={70}>
                  {categoryData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip contentStyle={{ backgroundColor: '#1c1917', borderRadius: '12px' }} />
              </PieChart>
            </ResponsiveContainer>
          </div>

          <div className="space-y-1.5 text-xs text-stone-300">
            {categoryData.map((cat) => (
              <div key={cat.name} className="flex items-center justify-between">
                <span className="flex items-center gap-2">
                  <span className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: cat.color }} />
                  {cat.name}
                </span>
                <span className="font-bold text-amber-300">{cat.value}%</span>
              </div>
            ))}
          </div>
        </div>

      </div>
    </div>
  );
};
