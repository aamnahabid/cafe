import React, { useState } from 'react';
import {
  User as UserIcon,
  MapPin,
  Heart,
  Clock,
  ShieldCheck,
  Save,
  Plus,
  Trash2,
  Printer,
  RotateCcw,
  KeyRound,
  CheckCircle2,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { ProductCard } from './ProductCard';

export const CustomerProfile: React.FC = () => {
  const { currentUser, updateUserProfile, products, wishlist, orders, addToCart, setCurrentView, setActiveTrackingOrder, showToast } = useApp();

  const [activeTab, setActiveTab] = useState<'orders' | 'wishlist' | 'addresses' | 'settings'>('orders');

  const [fullName, setFullName] = useState(currentUser.fullName);
  const [email, setEmail] = useState(currentUser.email);
  const [phone, setPhone] = useState(currentUser.phone);

  const [newAddressLabel, setNewAddressLabel] = useState('');
  const [newAddressText, setNewAddressText] = useState('');

  const [newPassword, setNewPassword] = useState('');

  const favoriteProducts = products.filter((p) => wishlist.includes(p.id));

  const handleSaveProfile = (e: React.FormEvent) => {
    e.preventDefault();
    updateUserProfile({ fullName, email, phone });
  };

  const handleAddAddress = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newAddressLabel || !newAddressText) return;
    const newAddr = {
      id: `addr-${Date.now()}`,
      label: newAddressLabel,
      address: newAddressText,
      isDefault: currentUser.addresses.length === 0,
    };
    updateUserProfile({ addresses: [...currentUser.addresses, newAddr] });
    setNewAddressLabel('');
    setNewAddressText('');
    showToast('Address Saved', 'New delivery location added.', 'success');
  };

  const handleDeleteAddress = (id: string) => {
    updateUserProfile({ addresses: currentUser.addresses.filter((a) => a.id !== id) });
    showToast('Address Removed', 'Location removed from saved addresses.', 'info');
  };

  const handleReorder = (order: typeof orders[0]) => {
    order.items.forEach((item) => {
      addToCart(item.product, item.quantity, item.selectedOptions);
    });
    showToast('Items Added to Cart', 'Previous order added to cart.', 'success');
  };

  return (
    <div className="py-12 bg-stone-900 text-stone-100 min-h-screen">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        
        {/* Profile Banner */}
        <div className="p-8 rounded-3xl bg-gradient-to-r from-stone-950 via-stone-900 to-amber-950/60 border border-amber-900/50 shadow-xl flex flex-col sm:flex-row items-center gap-6">
          <img
            src={currentUser.avatar}
            alt={currentUser.fullName}
            className="w-20 h-20 rounded-2xl object-cover border-2 border-amber-500 shadow-md shrink-0"
          />
          <div className="flex-1 text-center sm:text-left space-y-1">
            <div className="flex items-center justify-center sm:justify-start gap-2">
              <h1 className="font-serif text-2xl font-bold text-stone-100">{currentUser.fullName}</h1>
              {currentUser.role === 'admin' && (
                <span className="px-2.5 py-0.5 rounded-full bg-amber-500 text-stone-950 font-bold text-[10px] uppercase">
                  Admin Manager
                </span>
              )}
            </div>
            <p className="text-stone-400 text-xs">{currentUser.email} • {currentUser.phone}</p>
          </div>

          <div className="flex gap-2">
            <button
              onClick={() => setActiveTab('orders')}
              className={`px-4 py-2 rounded-xl text-xs font-semibold transition-all ${
                activeTab === 'orders' ? 'bg-amber-600 text-stone-950' : 'bg-stone-800 text-stone-300'
              }`}
            >
              Order History ({orders.length})
            </button>
            <button
              onClick={() => setActiveTab('wishlist')}
              className={`px-4 py-2 rounded-xl text-xs font-semibold transition-all ${
                activeTab === 'wishlist' ? 'bg-amber-600 text-stone-950' : 'bg-stone-800 text-stone-300'
              }`}
            >
              Favorites ({wishlist.length})
            </button>
          </div>
        </div>

        {/* Navigation Tabs */}
        <div className="flex items-center gap-2 border-b border-stone-800 pb-2 text-xs font-semibold">
          <button
            onClick={() => setActiveTab('orders')}
            className={`pb-2 px-3 transition-colors border-b-2 flex items-center gap-1.5 ${
              activeTab === 'orders' ? 'border-amber-500 text-amber-300' : 'border-transparent text-stone-400'
            }`}
          >
            <Clock className="w-4 h-4" /> Order History
          </button>

          <button
            onClick={() => setActiveTab('wishlist')}
            className={`pb-2 px-3 transition-colors border-b-2 flex items-center gap-1.5 ${
              activeTab === 'wishlist' ? 'border-amber-500 text-amber-300' : 'border-transparent text-stone-400'
            }`}
          >
            <Heart className="w-4 h-4" /> Wishlist ({wishlist.length})
          </button>

          <button
            onClick={() => setActiveTab('addresses')}
            className={`pb-2 px-3 transition-colors border-b-2 flex items-center gap-1.5 ${
              activeTab === 'addresses' ? 'border-amber-500 text-amber-300' : 'border-transparent text-stone-400'
            }`}
          >
            <MapPin className="w-4 h-4" /> Saved Addresses
          </button>

          <button
            onClick={() => setActiveTab('settings')}
            className={`pb-2 px-3 transition-colors border-b-2 flex items-center gap-1.5 ${
              activeTab === 'settings' ? 'border-amber-500 text-amber-300' : 'border-transparent text-stone-400'
            }`}
          >
            <UserIcon className="w-4 h-4" /> Profile Settings
          </button>
        </div>

        {/* Tab 1: Order History */}
        {activeTab === 'orders' && (
          <div className="space-y-4">
            {orders.length === 0 ? (
              <p className="text-stone-500 text-xs py-8 text-center">No past orders found.</p>
            ) : (
              orders.map((ord) => (
                <div key={ord.id} className="p-6 rounded-3xl bg-stone-800/80 border border-stone-700/80 space-y-4">
                  <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2 border-b border-stone-700 pb-3">
                    <div>
                      <span className="text-xs font-mono font-bold text-amber-300">#{ord.orderNumber}</span>
                      <p className="text-[11px] text-stone-400">Placed on {new Date(ord.createdAt).toLocaleDateString()}</p>
                    </div>

                    <div className="flex items-center gap-3">
                      <span className="px-3 py-1 rounded-full bg-amber-500/20 text-amber-300 text-xs font-bold uppercase">
                        {ord.orderStatus.replace(/_/g, ' ')}
                      </span>

                      <button
                        onClick={() => {
                          setActiveTrackingOrder(ord);
                          setCurrentView('track');
                        }}
                        className="px-3 py-1.5 rounded-xl bg-amber-600 hover:bg-amber-500 text-stone-950 font-bold text-xs"
                      >
                        Track Order
                      </button>

                      <button
                        onClick={() => handleReorder(ord)}
                        className="p-2 rounded-xl bg-stone-700 hover:bg-stone-600 text-amber-300 text-xs font-semibold flex items-center gap-1"
                        title="Reorder items"
                      >
                        <RotateCcw className="w-3.5 h-3.5" /> Reorder
                      </button>
                    </div>
                  </div>

                  {/* Items Summary */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs">
                    {ord.items.map((item) => (
                      <div key={item.id} className="flex items-center gap-2 text-stone-300">
                        <img src={item.product.image} alt={item.product.name} className="w-10 h-10 rounded-lg object-cover" />
                        <div>
                          <span className="font-semibold">{item.product.name} x{item.quantity}</span>
                          <span className="block text-[10px] text-amber-400 font-bold">${item.totalPrice.toFixed(2)}</span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              ))
            )}
          </div>
        )}

        {/* Tab 2: Wishlist */}
        {activeTab === 'wishlist' && (
          <div>
            {favoriteProducts.length === 0 ? (
              <div className="py-12 text-center text-stone-400 text-xs">
                Your wishlist is empty. Click the heart icon on any product to save it here!
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {favoriteProducts.map((prod) => (
                  <ProductCard key={prod.id} product={prod} />
                ))}
              </div>
            )}
          </div>
        )}

        {/* Tab 3: Saved Addresses */}
        {activeTab === 'addresses' && (
          <div className="space-y-6 max-w-2xl">
            <div className="grid grid-cols-1 gap-3">
              {currentUser.addresses.map((addr) => (
                <div key={addr.id} className="p-4 rounded-2xl bg-stone-800 border border-stone-700 flex items-center justify-between text-xs">
                  <div>
                    <span className="font-bold text-amber-300 uppercase tracking-wider block mb-1">
                      {addr.label} {addr.isDefault && '(Default)'}
                    </span>
                    <p className="text-stone-300">{addr.address}</p>
                  </div>
                  <button
                    onClick={() => handleDeleteAddress(addr.id)}
                    className="p-2 text-stone-500 hover:text-red-400"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              ))}
            </div>

            {/* Add Address Form */}
            <form onSubmit={handleAddAddress} className="p-4 rounded-2xl bg-stone-950/60 border border-stone-800 space-y-3 text-xs">
              <h4 className="font-semibold text-amber-200">Add New Delivery Location</h4>
              <input
                type="text"
                value={newAddressLabel}
                onChange={(e) => setNewAddressLabel(e.target.value)}
                placeholder="Label (e.g., Home, Office, Gym)"
                className="w-full bg-stone-800 border border-stone-700 rounded-xl p-2.5 text-stone-100"
                required
              />
              <input
                type="text"
                value={newAddressText}
                onChange={(e) => setNewAddressText(e.target.value)}
                placeholder="Full address details..."
                className="w-full bg-stone-800 border border-stone-700 rounded-xl p-2.5 text-stone-100"
                required
              />
              <button
                type="submit"
                className="px-4 py-2 rounded-xl bg-amber-600 hover:bg-amber-500 text-stone-950 font-bold flex items-center gap-1.5"
              >
                <Plus className="w-4 h-4" /> Save Location
              </button>
            </form>
          </div>
        )}

        {/* Tab 4: Profile Settings */}
        {activeTab === 'settings' && (
          <form onSubmit={handleSaveProfile} className="p-6 rounded-3xl bg-stone-800/80 border border-stone-700 max-w-xl space-y-4 text-xs">
            <h3 className="font-serif text-lg font-bold text-amber-200">Personal Information</h3>
            <div>
              <label className="text-stone-400 block mb-1">Full Name</label>
              <input
                type="text"
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                className="w-full bg-stone-900 border border-stone-700 rounded-xl p-3 text-stone-100"
              />
            </div>
            <div>
              <label className="text-stone-400 block mb-1">Email Address</label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full bg-stone-900 border border-stone-700 rounded-xl p-3 text-stone-100"
              />
            </div>
            <div>
              <label className="text-stone-400 block mb-1">Phone Number</label>
              <input
                type="text"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                className="w-full bg-stone-900 border border-stone-700 rounded-xl p-3 text-stone-100"
              />
            </div>
            <button
              type="submit"
              className="px-6 py-3 rounded-xl bg-amber-600 hover:bg-amber-500 text-stone-950 font-bold flex items-center gap-2"
            >
              <Save className="w-4 h-4" /> Save Profile Changes
            </button>
          </form>
        )}

      </div>
    </div>
  );
};
