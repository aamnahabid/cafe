import React, { useState } from 'react';
import { AppProvider, useApp } from './context/AppContext';
import { Navbar } from './components/Navbar';
import { HeroBanner } from './components/HeroBanner';
import { CategoryGrid } from './components/CategoryGrid';
import { FeaturedProducts } from './components/FeaturedProducts';
import { PromotionsBanner } from './components/PromotionsBanner';
import { ReviewsSection } from './components/ReviewsSection';
import { Newsletter } from './components/Newsletter';
import { Footer } from './components/Footer';
import { MenuPage } from './components/MenuPage';
import { OrderTracking } from './components/OrderTracking';
import { CustomerProfile } from './components/CustomerProfile';
import { AdminDashboard } from './components/Admin/AdminDashboard';
import { CartDrawer } from './components/CartDrawer';
import { CheckoutModal } from './components/CheckoutModal';
import { ProductModal } from './components/ProductModal';
import { AiBaristaModal } from './components/AiBaristaModal';
import { ToastContainer } from './components/ToastContainer';

function MainApp() {
  const { currentView } = useApp();
  const [checkoutOpen, setCheckoutOpen] = useState(false);

  return (
    <div className="min-h-screen bg-[#121212] text-zinc-100 flex flex-col font-sans selection:bg-[#D4A373] selection:text-[#121212]">
      <Navbar />

      <main className="flex-1">
        {currentView === 'home' && (
          <>
            <HeroBanner />
            <CategoryGrid />
            <FeaturedProducts />
            <PromotionsBanner />
            <ReviewsSection />
            <Newsletter />
          </>
        )}

        {currentView === 'menu' && <MenuPage />}
        {currentView === 'offers' && <PromotionsBanner />}
        {currentView === 'track' && <OrderTracking />}
        {currentView === 'profile' && <CustomerProfile />}
        {currentView === 'admin' && <AdminDashboard />}
      </main>

      <Footer />

      {/* Global Modals & Overlay Components */}
      <CartDrawer onOpenCheckout={() => setCheckoutOpen(true)} />
      <CheckoutModal isOpen={checkoutOpen} onClose={() => setCheckoutOpen(false)} />
      <ProductModal />
      <AiBaristaModal />
      <ToastContainer />
    </div>
  );
}

export default function App() {
  return (
    <AppProvider>
      <MainApp />
    </AppProvider>
  );
}
