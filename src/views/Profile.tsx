import React from 'react';
import { MapPin, User, Settings, ShieldCheck, Heart, Clock, Phone, ChevronRight, LogOut, CheckCircle2, Briefcase, CreditCard, Users, Landmark } from 'lucide-react';
import { MainView } from '../types';

export default function Profile({ onLogout, navigate }: { onLogout: () => void, navigate?: (v: MainView) => void }) {
  return (
    <div className="flex flex-col h-full overflow-y-auto no-scrollbar bg-slate-50">
      
      {/* Header Profile Card */}
      <div className="bg-slate-900 pt-6 pb-8 px-6 rounded-b-[3rem] shadow-xl relative overflow-hidden shrink-0">
        <div className="absolute top-0 right-0 w-64 h-64 bg-emerald-500/10 blur-[50px] rounded-full pointer-events-none"></div>
        
        {/* Logo */}
        <div className="flex justify-between items-start mb-6 relative z-10">
          <img src="/agrinex_W.png" alt="AgriNex-Marchant" className="h-6 w-auto" />
        </div>
        
        <div className="flex flex-col md:flex-row items-center md:items-start gap-5 relative z-10 text-center md:text-left">
           <div className="relative">
             <div className="w-24 h-24 md:w-32 md:h-32 rounded-[2rem] bg-emerald-100 border-2 border-emerald-500/30 overflow-hidden shadow-lg p-0.5 flex flex-col justify-center items-center text-emerald-800">
               <Briefcase className="w-10 h-10 mb-1" />
               <span className="font-bold font-display text-sm">RB</span>
             </div>
             <div className="absolute -bottom-2 -right-2 md:bottom-2 md:-right-2 bg-emerald-500 rounded-lg p-1.5 border border-slate-900 shadow-sm">
               <CheckCircle2 className="w-4 h-4 text-white" />
             </div>
           </div>
           
           <div className="text-white mt-2 md:mt-4">
             <h1 className="text-2xl md:text-4xl font-display font-bold mb-1 md:mb-3">Rajesh Bansal</h1>
             <p className="text-slate-300 font-bold text-sm md:text-lg tracking-wide mb-1">AgriCorp Logistics Ltd.</p>
             <p className="text-emerald-400 font-bold text-xs tracking-wide">GST: 27AABCT2744H1Z6</p>
             <p className="text-slate-400 text-xs md:text-sm mt-3 flex items-center justify-center md:justify-start gap-1 font-medium">
               <MapPin className="w-3 h-3 md:w-4 md:h-4" /> Pune, Maharashtra
             </p>
           </div>
        </div>
        
        {/* Stats Row */}
        <div className="grid grid-cols-3 gap-3 md:gap-6 mt-8 md:mt-12 relative z-10">
          <div className="bg-white/10 backdrop-blur-md rounded-2xl p-3 md:p-6 border border-white/10 text-center md:text-left">
            <span className="text-[10px] text-emerald-300 font-bold uppercase tracking-widest block mb-1">Business Type</span>
            <span className="text-white font-bold text-sm md:text-lg">Wholesaler</span>
          </div>
          <div className="bg-white/10 backdrop-blur-md rounded-2xl p-3 border border-white/10 text-center md:text-left">
            <span className="text-[10px] text-emerald-300 font-bold uppercase tracking-widest block mb-1">Deals Done</span>
            <span className="text-white font-bold text-lg">86</span>
          </div>
          <div className="bg-white/10 backdrop-blur-md rounded-2xl p-3 border border-white/10 text-center md:text-left">
            <span className="text-[10px] text-emerald-300 font-bold uppercase tracking-widest block mb-1">Procurement</span>
            <span className="text-white font-bold text-sm md:text-lg">₹1.4 Cr YTD</span>
          </div>
        </div>
      </div>

      {/* Settings List */}
      <div className="px-4 py-6 space-y-4 shrink-0">
        
        <div className="bg-white rounded-[2rem] p-2 shadow-[0_8px_20px_rgba(0,0,0,0.03)] border border-slate-100">
           <ListItem icon={<Briefcase className="text-blue-500" />} bg="bg-blue-50" title="Business Profile" />
           <div className="h-px bg-slate-50 mx-4"></div>
           <ListItem icon={<Clock className="text-amber-500" />} bg="bg-amber-50" title="Procurement History" />
           <div className="h-px bg-slate-50 mx-4"></div>
           <ListItem icon={<Users className="text-emerald-500" />} bg="bg-emerald-50" title="Saved Farmers" />
           <div className="h-px bg-slate-50 mx-4"></div>
           <ListItem icon={<Heart className="text-rose-500" />} bg="bg-rose-50" title="Saved Listings" />
        </div>

        <div className="bg-white rounded-[2rem] p-2 shadow-[0_8px_20px_rgba(0,0,0,0.03)] border border-slate-100">
           <ListItem icon={<Landmark className="text-purple-500" />} bg="bg-purple-50" title="Payment Methods & Escrow" />
           <div className="h-px bg-slate-50 mx-4"></div>
           <ListItem icon={<ShieldCheck className="text-emerald-500" />} bg="bg-emerald-50" title="Account Security" />
           <div className="h-px bg-slate-50 mx-4"></div>
           <ListItem icon={<Phone className="text-indigo-500" />} bg="bg-indigo-50" title="AgriNex Support" />
           <div className="h-px bg-slate-50 mx-4"></div>
           <ListItem icon={<Settings className="text-slate-500" />} bg="bg-slate-50" title="App Settings" />
        </div>

        {/* Logout */}
        <button onClick={onLogout} className="w-full bg-rose-50 border border-rose-100/50 text-rose-600 font-bold py-4 rounded-[1.5rem] shadow-sm flex justify-center items-center gap-2 transition-all active:scale-95">
          <LogOut className="w-5 h-5" /> Logout
        </button>
        
        <p className="text-center text-[10px] font-bold text-slate-400 uppercase tracking-widest mt-4">AgriNex-Marchant v2.4.0</p>
      </div>

      {/* Safe Area Spacer */}
      <div className="h-32 md:h-40 shrink-0 w-full pointer-events-none"></div>

    </div>
  );
}

function ListItem({ icon, bg, title }: { icon: React.ReactNode, bg: string, title: string }) {
  return (
    <div className="flex items-center gap-4 p-3 hover:bg-slate-50 rounded-[1.5rem] cursor-pointer transition-colors group">
      <div className={`w-12 h-12 ${bg} rounded-xl flex items-center justify-center shrink-0 group-hover:scale-105 transition-transform`}>
        {icon}
      </div>
      <span className="font-bold text-slate-800 flex-1 text-sm md:text-base">{title}</span>
      <ChevronRight className="w-5 h-5 text-slate-300" />
    </div>
  );
}
