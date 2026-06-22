import React from 'react';
import { MainView } from '../types';
import { ChevronLeft, MapPin, Star, ShieldCheck, Mail, Phone, ShoppingBag, BadgeCheck } from 'lucide-react';
import { motion } from 'motion/react';

export default function FarmerProfile({ navigate }: { navigate: (view: MainView) => void }) {
  return (
    <div className="flex-1 flex flex-col bg-slate-50 relative h-full">
      <div className="bg-white px-5 pt-6 pb-4 border-b border-slate-100 sticky top-0 z-10 shadow-sm flex items-center justify-between">
        <div className="flex items-center gap-3">
          <button onClick={() => navigate('marketplace')} className="p-2 -ml-2 rounded-full hover:bg-slate-100">
             <ChevronLeft className="w-6 h-6 text-slate-700" />
          </button>
          <h1 className="text-xl font-display font-bold text-slate-900 leading-tight">Farmer Profile</h1>
        </div>
        <button className="text-emerald-600 font-bold text-sm bg-emerald-50 px-3 py-1.5 rounded-lg border border-emerald-100">
           Save
        </button>
      </div>

      <div className="flex-1 overflow-y-auto pb-24">
         <div className="bg-white p-5 border-b border-slate-100">
            <div className="flex items-start gap-4">
               <div className="w-20 h-20 bg-slate-200 rounded-2xl overflow-hidden shrink-0 border border-slate-200">
                 <img src="https://images.unsplash.com/photo-1592982537447-6f2cfdd31ac8?auto=format&fit=crop&q=80&w=200" alt="Farmer" className="w-full h-full object-cover" />
               </div>
               <div>
                  <h2 className="text-2xl font-display font-bold text-slate-900 mb-1">Ramesh Patel</h2>
                  <div className="flex items-center gap-1.5 text-xs text-slate-500 font-medium mb-2">
                    <MapPin className="w-3.5 h-3.5" /> Surat, Gujarat
                  </div>
                  <div className="inline-flex bg-emerald-50 text-emerald-700 px-2 py-1 rounded-md text-[10px] font-bold uppercase tracking-wider items-center gap-1 border border-emerald-100">
                    <BadgeCheck className="w-3.5 h-3.5" /> Verified Supplier
                  </div>
               </div>
            </div>

            <div className="flex gap-3 mt-5">
               <button className="flex-1 bg-slate-900 hover:bg-slate-800 text-white font-bold py-2.5 rounded-xl flex justify-center items-center gap-2 transition-colors">
                  <Phone className="w-4 h-4" /> Call
               </button>
               <button onClick={() => navigate('chat')} className="flex-1 bg-emerald-50 hover:bg-emerald-100 text-emerald-700 font-bold border border-emerald-200 py-2.5 rounded-xl flex justify-center items-center gap-2 transition-colors">
                  <Mail className="w-4 h-4" /> Message
               </button>
            </div>
         </div>

         <div className="p-5 space-y-4">
            <div className="grid grid-cols-2 gap-3">
               <div className="bg-white rounded-xl p-3 border border-slate-200 shadow-sm text-center">
                  <div className="text-[10px] uppercase font-bold text-slate-400 tracking-wider mb-1">Farm Size</div>
                  <div className="font-bold text-lg text-slate-800">12 Acres</div>
               </div>
               <div className="bg-white rounded-xl p-3 border border-slate-200 shadow-sm text-center">
                  <div className="text-[10px] uppercase font-bold text-slate-400 tracking-wider mb-1">Success Rate</div>
                  <div className="font-bold text-lg text-slate-800 flex items-center justify-center gap-1">
                    <Star className="w-4 h-4 text-amber-500" /> 4.9 <span className="text-sm font-medium text-slate-400">(42)</span>
                  </div>
               </div>
            </div>

            <div className="bg-white rounded-[1.5rem] p-5 border border-slate-200 shadow-sm">
               <h3 className="font-bold font-display text-lg text-slate-900 mb-4">Active Listings</h3>
               <div className="border border-slate-100 rounded-xl p-3 flex justify-between items-center mb-3 hover:border-emerald-300 transition-colors cursor-pointer">
                  <div>
                     <div className="font-bold text-slate-800">Organic Cotton (BT)</div>
                     <div className="text-xs text-slate-500 font-medium">120 Tons • Nov Harvest</div>
                  </div>
                  <div className="font-bold text-emerald-600">₹7,200/Q</div>
               </div>
            </div>
         </div>
      </div>
    </div>
  );
}
