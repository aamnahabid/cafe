import React, { useState } from 'react';
import { Clock, ChefHat, Truck, CheckCircle2, RotateCw, Eye, Printer } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { OrderStatus } from '../../types';

export const AdminOrders: React.FC = () => {
  const { orders, updateOrderStatus, setActiveTrackingOrder, setCurrentView } = useApp();

  const [statusFilter, setStatusFilter] = useState<string>('all');

  const filteredOrders = orders.filter((o) => {
    if (statusFilter === 'all') return true;
    return o.orderStatus === statusFilter;
  });

  const getStatusBadge = (status: OrderStatus) => {
    switch (status) {
      case 'received':
        return <span className="px-2.5 py-1 rounded-full bg-blue-500/20 text-blue-300 font-bold text-[10px] uppercase">Received</span>;
      case 'confirmed':
        return <span className="px-2.5 py-1 rounded-full bg-amber-500/20 text-amber-300 font-bold text-[10px] uppercase">Confirmed</span>;
      case 'preparing':
        return <span className="px-2.5 py-1 rounded-full bg-orange-500/20 text-orange-300 font-bold text-[10px] uppercase">Preparing</span>;
      case 'out_for_delivery':
      case 'ready':
        return <span className="px-2.5 py-1 rounded-full bg-purple-500/20 text-purple-300 font-bold text-[10px] uppercase">Out / Ready</span>;
      case 'delivered':
        return <span className="px-2.5 py-1 rounded-full bg-emerald-500/20 text-emerald-300 font-bold text-[10px] uppercase">Delivered</span>;
      default:
        return <span className="px-2.5 py-1 rounded-full bg-stone-700 text-stone-300 font-bold text-[10px] uppercase">{status}</span>;
    }
  };

  return (
    <div className="space-y-6">
      {/* Filter Tabs */}
      <div className="flex gap-2 overflow-x-auto pb-2 text-xs font-semibold">
        {['all', 'received', 'confirmed', 'preparing', 'out_for_delivery', 'delivered'].map((st) => (
          <button
            key={st}
            onClick={() => setStatusFilter(st)}
            className={`px-4 py-2 rounded-xl uppercase transition-all shrink-0 ${
              statusFilter === st
                ? 'bg-amber-600 text-stone-950 font-bold'
                : 'bg-stone-800 text-stone-400 hover:text-stone-200'
            }`}
          >
            {st.replace(/_/g, ' ')}
          </button>
        ))}
      </div>

      {/* Orders Table */}
      <div className="overflow-x-auto rounded-3xl bg-stone-800/80 border border-stone-700/80 shadow-xl text-xs text-stone-300">
        <table className="w-full text-left">
          <thead className="bg-stone-900 text-amber-300 uppercase font-semibold text-[10px] tracking-wider border-b border-stone-700">
            <tr>
              <th className="p-4">Order #</th>
              <th className="p-4">Customer</th>
              <th className="p-4">Items Summary</th>
              <th className="p-4">Total</th>
              <th className="p-4">Status</th>
              <th className="p-4 text-right">Update Status</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-stone-700/60">
            {filteredOrders.map((ord) => (
              <tr key={ord.id} className="hover:bg-stone-800 transition-colors">
                <td className="p-4 font-mono font-bold text-amber-300">#{ord.orderNumber}</td>
                <td className="p-4">
                  <div className="font-bold text-stone-100">{ord.customerName}</div>
                  <div className="text-[10px] text-stone-400">{ord.customerPhone}</div>
                </td>
                <td className="p-4">
                  <div className="line-clamp-2 max-w-xs text-stone-300">
                    {ord.items.map((i) => `${i.quantity}x ${i.product.name}`).join(', ')}
                  </div>
                </td>
                <td className="p-4 font-bold text-stone-100">${ord.totalAmount.toFixed(2)}</td>
                <td className="p-4">{getStatusBadge(ord.orderStatus)}</td>
                <td className="p-4 text-right">
                  <div className="flex items-center justify-end gap-2">
                    <select
                      value={ord.orderStatus}
                      onChange={(e) => updateOrderStatus(ord.id, e.target.value as OrderStatus)}
                      className="bg-stone-900 border border-stone-700 rounded-lg px-2 py-1 text-stone-200 text-xs focus:outline-none focus:border-amber-500"
                    >
                      <option value="received">Received</option>
                      <option value="confirmed">Confirmed</option>
                      <option value="preparing">Preparing</option>
                      <option value="out_for_delivery">Out for Delivery</option>
                      <option value="delivered">Delivered</option>
                    </select>

                    <button
                      onClick={() => {
                        setActiveTrackingOrder(ord);
                        setCurrentView('track');
                      }}
                      className="p-2 rounded-lg bg-stone-700 hover:bg-stone-600 text-amber-300"
                      title="View Live Tracker"
                    >
                      <Eye className="w-4 h-4" />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};
