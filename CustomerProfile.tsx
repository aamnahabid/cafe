import React from 'react';
import { Coffee, MapPin, Phone, Mail, Clock, Instagram, Facebook, Twitter } from 'lucide-react';
import { useApp } from '../context/AppContext';

export const Footer: React.FC = () => {
  const { setCurrentView } = useApp();

  return (
    <footer className="bg-stone-950 text-stone-300 border-t border-stone-800 text-xs">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          
          {/* Col 1: Brand */}
          <div className="space-y-3">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-lg bg-amber-600 flex items-center justify-center text-stone-950 font-bold">
                <Coffee className="w-5 h-5" />
              </div>
              <span className="font-serif text-lg font-bold text-stone-100">Artisan Roast Café</span>
            </div>
            <p className="text-stone-400 text-xs leading-relaxed">
              Crafting single-origin espresso, loose-leaf teas, and French butter pastries. Delivered hot to your home or office.
            </p>
          </div>

          {/* Col 2: Navigation */}
          <div className="space-y-2">
            <h4 className="font-bold text-amber-300 uppercase tracking-wider text-[11px]">Quick Links</h4>
            <ul className="space-y-1.5 text-stone-400">
              <li>
                <button onClick={() => setCurrentView('home')} className="hover:text-amber-200 transition-colors">
                  Home
                </button>
              </li>
              <li>
                <button onClick={() => setCurrentView('menu')} className="hover:text-amber-200 transition-colors">
                  Our Menu
                </button>
              </li>
              <li>
                <button onClick={() => setCurrentView('offers')} className="hover:text-amber-200 transition-colors">
                  Special Offers
                </button>
              </li>
              <li>
                <button onClick={() => setCurrentView('track')} className="hover:text-amber-200 transition-colors">
                  Track Order
                </button>
              </li>
            </ul>
          </div>

          {/* Col 3: Hours & Address */}
          <div className="space-y-2">
            <h4 className="font-bold text-amber-300 uppercase tracking-wider text-[11px]">Café Location</h4>
            <p className="flex items-start gap-2 text-stone-400">
              <MapPin className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
              <span>742 Evergreen Terrace, San Francisco, CA 94105</span>
            </p>
            <p className="flex items-center gap-2 text-stone-400">
              <Phone className="w-4 h-4 text-amber-400 shrink-0" />
              <span>+1 (555) 234-5678</span>
            </p>
            <p className="flex items-center gap-2 text-stone-400">
              <Clock className="w-4 h-4 text-amber-400 shrink-0" />
              <span>Mon - Sun: 6:30 AM - 9:00 PM</span>
            </p>
          </div>

          {/* Col 4: Socials */}
          <div className="space-y-3">
            <h4 className="font-bold text-amber-300 uppercase tracking-wider text-[11px]">Follow Us</h4>
            <div className="flex gap-3 text-stone-400">
              <a href="#instagram" className="p-2 rounded-lg bg-stone-900 hover:text-amber-300 hover:bg-stone-800 transition-colors">
                <Instagram className="w-4 h-4" />
              </a>
              <a href="#facebook" className="p-2 rounded-lg bg-stone-900 hover:text-amber-300 hover:bg-stone-800 transition-colors">
                <Facebook className="w-4 h-4" />
              </a>
              <a href="#twitter" className="p-2 rounded-lg bg-stone-900 hover:text-amber-300 hover:bg-stone-800 transition-colors">
                <Twitter className="w-4 h-4" />
              </a>
            </div>
            <p className="text-[11px] text-stone-500">
              © {new Date().getFullYear()} Artisan Roast Café Inc. All rights reserved.
            </p>
          </div>

        </div>
      </div>
    </footer>
  );
};
