import React, { useState } from 'react';
import {
  Coffee,
  ShoppingBag,
  Heart,
  Search,
  Sparkles,
  User as UserIcon,
  Menu as MenuIcon,
  X,
  ShieldCheck,
  Clock,
  Tag,
  Home,
  BookOpen,
} from 'lucide-react';
import { useApp } from '../context/AppContext';

export const Navbar: React.FC = () => {
  const {
    currentView,
    setCurrentView,
    cart,
    setIsCartOpen,
    wishlist,
    searchQuery,
    setSearchQuery,
    currentUser,
    switchUserRole,
    setIsAiBaristaOpen,
  } = useApp();

  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [roleDropdownOpen, setRoleDropdownOpen] = useState(false);

  const cartItemsCount = cart.reduce((sum, item) => sum + item.quantity, 0);

  const handleSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setSearchQuery(e.target.value);
    if (currentView !== 'menu' && e.target.value.trim().length > 0) {
      setCurrentView('menu');
    }
  };

  return (
    <header className="sticky top-0 z-40 bg-[#121212]/95 backdrop-blur-md border-b border-zinc-800 text-zinc-100 transition-all">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <button
            onClick={() => {
              setCurrentView('home');
              setMobileMenuOpen(false);
            }}
            className="flex items-center gap-3 group focus:outline-none"
          >
            <div className="w-10 h-10 rounded-xl bg-[#D4A373] text-[#121212] font-bold font-serif flex items-center justify-center text-xl shadow-md group-hover:scale-105 transition-transform">
              ☕
            </div>
            <div className="text-left">
              <span className="font-serif text-xl font-bold tracking-tight text-zinc-100 block">
                ARTISAN
              </span>
              <span className="text-[10px] tracking-[0.2em] font-mono text-[#D4A373] uppercase font-bold block">
                CAFÉ & ROASTERY
              </span>
            </div>
          </button>

          {/* Search Bar - Desktop */}
          <div className="hidden md:flex items-center flex-1 max-w-md mx-8">
            <div className="relative w-full">
              <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-zinc-500" />
              <input
                type="text"
                value={searchQuery}
                onChange={handleSearchChange}
                placeholder="Search lattes, sourdough, croissants..."
                className="w-full bg-zinc-900 text-zinc-100 text-sm pl-10 pr-4 py-2 rounded-full border border-zinc-700/80 focus:outline-none focus:border-[#D4A373] focus:ring-1 focus:ring-[#D4A373] placeholder-zinc-500 transition-all"
              />
              {searchQuery && (
                <button
                  onClick={() => setSearchQuery('')}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-zinc-400 hover:text-zinc-200 text-xs"
                >
                  Clear
                </button>
              )}
            </div>
          </div>

          {/* Desktop Navigation Links */}
          <nav className="hidden lg:flex items-center gap-1">
            <button
              onClick={() => setCurrentView('home')}
              className={`px-3.5 py-2 rounded-full text-xs font-bold uppercase tracking-wider transition-colors flex items-center gap-1.5 ${
                currentView === 'home'
                  ? 'bg-[#D4A373]/20 text-[#D4A373] border border-[#D4A373]/40'
                  : 'text-zinc-300 hover:text-[#D4A373] hover:bg-zinc-800/60'
              }`}
            >
              <Home className="w-3.5 h-3.5" />
              Home
            </button>

            <button
              onClick={() => setCurrentView('menu')}
              className={`px-3.5 py-2 rounded-full text-xs font-bold uppercase tracking-wider transition-colors flex items-center gap-1.5 ${
                currentView === 'menu'
                  ? 'bg-[#D4A373]/20 text-[#D4A373] border border-[#D4A373]/40'
                  : 'text-zinc-300 hover:text-[#D4A373] hover:bg-zinc-800/60'
              }`}
            >
              <BookOpen className="w-3.5 h-3.5" />
              Menu
            </button>

            <button
              onClick={() => setCurrentView('offers')}
              className={`px-3.5 py-2 rounded-full text-xs font-bold uppercase tracking-wider transition-colors flex items-center gap-1.5 ${
                currentView === 'offers'
                  ? 'bg-[#D4A373]/20 text-[#D4A373] border border-[#D4A373]/40'
                  : 'text-zinc-300 hover:text-[#D4A373] hover:bg-zinc-800/60'
              }`}
            >
              <Tag className="w-3.5 h-3.5" />
              Offers
            </button>

            <button
              onClick={() => setCurrentView('track')}
              className={`px-3.5 py-2 rounded-full text-xs font-bold uppercase tracking-wider transition-colors flex items-center gap-1.5 ${
                currentView === 'track'
                  ? 'bg-[#D4A373]/20 text-[#D4A373] border border-[#D4A373]/40'
                  : 'text-zinc-300 hover:text-[#D4A373] hover:bg-zinc-800/60'
              }`}
            >
              <Clock className="w-3.5 h-3.5" />
              Track
            </button>
          </nav>

          {/* Right Action Icons */}
          <div className="flex items-center gap-2 sm:gap-3">
            {/* AI Barista Assistant Button */}
            <button
              onClick={() => setIsAiBaristaOpen(true)}
              className="px-4 py-2 rounded-full bg-[#D4A373] hover:bg-[#c39262] text-[#121212] font-bold text-xs uppercase tracking-wider shadow-md flex items-center gap-1.5 transition-all hover:scale-105 active:scale-95"
            >
              <Sparkles className="w-3.5 h-3.5 text-[#121212] animate-pulse" />
              <span className="hidden sm:inline">AI Barista</span>
            </button>

            {/* Wishlist Button */}
            <button
              onClick={() => setCurrentView('profile')}
              className="relative p-2.5 rounded-full text-zinc-300 hover:text-[#D4A373] hover:bg-zinc-800/60 transition-colors"
              title="Wishlist"
            >
              <Heart className="w-5 h-5" />
              {wishlist.length > 0 && (
                <span className="absolute top-1 right-1 w-4 h-4 rounded-full bg-[#D4A373] text-[#121212] font-bold text-[10px] flex items-center justify-center">
                  {wishlist.length}
                </span>
              )}
            </button>

            {/* Cart Trigger */}
            <button
              onClick={() => setIsCartOpen(true)}
              className="relative p-2.5 rounded-full text-zinc-100 hover:bg-zinc-800 transition-colors bg-zinc-900 border border-zinc-700/80"
              title="View Cart"
            >
              <ShoppingBag className="w-5 h-5 text-[#D4A373]" />
              {cartItemsCount > 0 && (
                <span className="absolute -top-1 -right-1 min-w-5 h-5 px-1 rounded-full bg-[#D4A373] text-[#121212] font-extrabold text-xs flex items-center justify-center shadow-md animate-bounce">
                  {cartItemsCount}
                </span>
              )}
            </button>

            {/* User Profile & Demo Role Switcher */}
            <div className="relative">
              <button
                onClick={() => setRoleDropdownOpen(!roleDropdownOpen)}
                className="flex items-center gap-2 pl-2 pr-3 py-1.5 rounded-full bg-zinc-900 border border-zinc-700/80 hover:border-[#D4A373] transition-colors"
              >
                <img
                  src={currentUser.avatar}
                  alt={currentUser.fullName}
                  className="w-7 h-7 rounded-full object-cover border border-[#D4A373]/60"
                />
                <span className="hidden xl:inline text-xs font-medium text-zinc-200">
                  {currentUser.role === 'admin' ? 'Manager' : currentUser.fullName.split(' ')[0]}
                </span>
                {currentUser.role === 'admin' && (
                  <ShieldCheck className="w-3.5 h-3.5 text-[#D4A373]" />
                )}
              </button>

              {roleDropdownOpen && (
                <div className="absolute right-0 mt-2 w-56 rounded-3xl bg-zinc-900 border border-zinc-800 shadow-2xl py-3 z-50 text-zinc-200">
                  <div className="px-4 py-2 border-b border-zinc-800">
                    <p className="text-[10px] font-mono uppercase tracking-widest text-zinc-500">Current Profile</p>
                    <p className="text-sm font-semibold text-[#D4A373]">{currentUser.fullName}</p>
                    <p className="text-[11px] text-zinc-400">{currentUser.email}</p>
                  </div>

                  <div className="py-1">
                    <button
                      onClick={() => {
                        setCurrentView('profile');
                        setRoleDropdownOpen(false);
                      }}
                      className="w-full text-left px-4 py-2 text-xs hover:bg-zinc-800 flex items-center gap-2"
                    >
                      <UserIcon className="w-4 h-4 text-[#D4A373]" />
                      My Profile & Orders
                    </button>

                    {currentUser.role === 'admin' && (
                      <button
                        onClick={() => {
                          setCurrentView('admin');
                          setRoleDropdownOpen(false);
                        }}
                        className="w-full text-left px-4 py-2 text-xs text-[#D4A373] font-semibold hover:bg-zinc-800 flex items-center gap-2"
                      >
                        <ShieldCheck className="w-4 h-4 text-[#D4A373]" />
                        Admin Management
                      </button>
                    )}
                  </div>

                  <div className="px-4 py-2 border-t border-zinc-800 text-[11px] text-zinc-400">
                    <p className="mb-1 font-semibold text-zinc-300">Demo Role Switcher:</p>
                    <div className="flex gap-1.5">
                      <button
                        onClick={() => {
                          switchUserRole('customer');
                          setRoleDropdownOpen(false);
                        }}
                        className={`flex-1 py-1 px-2 rounded-full text-[10px] font-medium transition-colors ${
                          currentUser.role === 'customer'
                            ? 'bg-[#D4A373] text-[#121212] font-bold'
                            : 'bg-zinc-800 text-zinc-300 hover:bg-zinc-700'
                        }`}
                      >
                        Customer
                      </button>
                      <button
                        onClick={() => {
                          switchUserRole('admin');
                          setRoleDropdownOpen(false);
                        }}
                        className={`flex-1 py-1 px-2 rounded-full text-[10px] font-medium transition-colors ${
                          currentUser.role === 'admin'
                            ? 'bg-[#D4A373] text-[#121212] font-bold'
                            : 'bg-zinc-800 text-zinc-300 hover:bg-zinc-700'
                        }`}
                      >
                        Admin
                      </button>
                    </div>
                  </div>
                </div>
              )}
            </div>

            {/* Mobile Menu Toggle */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="lg:hidden p-2 text-zinc-300 hover:text-zinc-100"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <MenuIcon className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {/* Search Bar - Mobile */}
        <div className="md:hidden pb-4 pt-1">
          <div className="relative w-full">
            <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-stone-400" />
            <input
              type="text"
              value={searchQuery}
              onChange={handleSearchChange}
              placeholder="Search cafe menu..."
              className="w-full bg-stone-800 text-stone-100 text-xs pl-10 pr-4 py-2 rounded-full border border-stone-700 focus:outline-none focus:border-amber-500"
            />
          </div>
        </div>

        {/* Mobile Dropdown Navigation */}
        {mobileMenuOpen && (
          <div className="lg:hidden border-t border-stone-800 py-3 space-y-1 text-sm">
            <button
              onClick={() => {
                setCurrentView('home');
                setMobileMenuOpen(false);
              }}
              className="w-full text-left px-4 py-2 text-stone-200 hover:bg-stone-800 rounded-lg flex items-center gap-2"
            >
              <Home className="w-4 h-4 text-amber-400" /> Home
            </button>
            <button
              onClick={() => {
                setCurrentView('menu');
                setMobileMenuOpen(false);
              }}
              className="w-full text-left px-4 py-2 text-stone-200 hover:bg-stone-800 rounded-lg flex items-center gap-2"
            >
              <BookOpen className="w-4 h-4 text-amber-400" /> Full Menu
            </button>
            <button
              onClick={() => {
                setCurrentView('offers');
                setMobileMenuOpen(false);
              }}
              className="w-full text-left px-4 py-2 text-stone-200 hover:bg-stone-800 rounded-lg flex items-center gap-2"
            >
              <Tag className="w-4 h-4 text-amber-400" /> Offers & Coupons
            </button>
            <button
              onClick={() => {
                setCurrentView('track');
                setMobileMenuOpen(false);
              }}
              className="w-full text-left px-4 py-2 text-stone-200 hover:bg-stone-800 rounded-lg flex items-center gap-2"
            >
              <Clock className="w-4 h-4 text-amber-400" /> Track Active Order
            </button>
            <button
              onClick={() => {
                setCurrentView('profile');
                setMobileMenuOpen(false);
              }}
              className="w-full text-left px-4 py-2 text-stone-200 hover:bg-stone-800 rounded-lg flex items-center gap-2"
            >
              <UserIcon className="w-4 h-4 text-amber-400" /> My Profile & Wishlist
            </button>

            {currentUser.role === 'admin' && (
              <button
                onClick={() => {
                  setCurrentView('admin');
                  setMobileMenuOpen(false);
                }}
                className="w-full text-left px-4 py-2 text-amber-300 font-semibold bg-amber-950/40 border border-amber-900/50 rounded-lg flex items-center gap-2"
              >
                <ShieldCheck className="w-4 h-4 text-amber-400" /> Admin Dashboard
              </button>
            )}
          </div>
        )}
      </div>
    </header>
  );
};
