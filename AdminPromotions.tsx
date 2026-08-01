import React from 'react';
import { Users, Mail, Phone, MapPin, ShieldCheck } from 'lucide-react';
import { DEMO_USERS } from '../../data/mockData';

export const AdminCustomers: React.FC = () => {
  return (
    <div className="space-y-6">
      <div className="p-6 rounded-3xl bg-stone-800/80 border border-stone-700/80 space-y-4">
        <h3 className="font-serif text-xl font-bold text-stone-100">Customer Roster</h3>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
          {DEMO_USERS.map((usr) => (
            <div key={usr.id} className="p-4 rounded-2xl bg-stone-900 border border-stone-800 flex items-center gap-4">
              <img src={usr.avatar} alt={usr.fullName} className="w-12 h-12 rounded-full object-cover border border-amber-500/50" />
              <div className="space-y-1">
                <div className="flex items-center gap-2">
                  <h4 className="font-bold text-stone-100 text-sm">{usr.fullName}</h4>
                  {usr.role === 'admin' && (
                    <span className="px-2 py-0.5 rounded bg-amber-500 text-stone-950 font-bold text-[9px]">Manager</span>
                  )}
                </div>
                <p className="text-stone-400 flex items-center gap-1">
                  <Mail className="w-3 h-3 text-amber-400" /> {usr.email}
                </p>
                <p className="text-stone-400 flex items-center gap-1">
                  <Phone className="w-3 h-3 text-amber-400" /> {usr.phone}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
