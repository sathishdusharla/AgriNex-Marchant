import React from 'react';
import { MainView } from '../types';
import { Truck, MapPin, Box, CheckCircle2, Navigation, ChevronLeft, Map } from 'lucide-react';
import { motion } from 'motion/react';

export default function Tracking({ navigate }: { navigate: (view: MainView) => void }) {
  return (
    <div className="flex-1 flex flex-col bg-slate-50 relative h-full">
      <div className="bg-white px-5 pt-6 pb-4 border-b border-slate-100 sticky top-0 z-10 shadow-sm flex items-center gap-3">
        <button onClick={() => navigate('dashboard')} className="p-2 -ml-2 rounded-full hover:bg-slate-100">
           <ChevronLeft className="w-6 h-6 text-slate-700" />
        </button>
        <div>
          <h1 className="text-xl font-display font-bold text-slate-900 leading-tight">Live Tracking</h1>
          <span className="text-xs font-semibold text-slate-500">Logistics & Delivery</span>
        </div>
      </div>

      <div className="flex-1 overflow-y-auto p-5 pb-24 space-y-4">
        
        <div className="bg-white rounded-[1.5rem] border border-slate-200 shadow-sm overflow-hidden">
           {/* Mock Map Area */}
           <div className="h-40 bg-slate-200 relative overflow-hidden flex items-center justify-center">
              <div className="absolute inset-0 opacity-20 pointer-events-none" style={{ backgroundImage: 'url("https://www.transparenttextures.com/patterns/cubes.png")' }}></div>
              <Map className="w-12 h-12 text-slate-400 opacity-50" />
              <div className="absolute top-1/2 left-1/4 w-3 h-3 bg-blue-500 rounded-full border-2 border-white shadow-md animate-pulse"></div>
              <div className="absolute top-1/3 right-1/4 w-4 h-4 bg-emerald-500 rounded-full border-2 border-white shadow-md flex items-center justify-center">
                <MapPin className="w-2 h-2 text-white" />
              </div>
           </div>

           <div className="p-5">
              <div className="flex justify-between items-start mb-4">
                 <div>
                    <h2 className="font-bold font-display text-lg text-slate-900">DL-175: Soya Bean</h2>
                    <span className="text-xs font-semibold text-emerald-600 flex items-center gap-1 mt-0.5"><Truck className="w-3.5 h-3.5" /> En Route</span>
                 </div>
                 <div className="text-right">
                    <span className="text-[10px] uppercase font-bold text-slate-400 block mb-0.5">ETA</span>
                    <span className="font-bold text-slate-800">2 Hours</span>
                 </div>
              </div>

              <div className="space-y-4 relative before:absolute before:inset-0 before:ml-[11px] before:-translate-x-px md:before:mx-auto md:before:translate-x-0 before:h-full before:w-0.5 before:bg-gradient-to-b before:from-transparent before:via-slate-200 before:to-transparent">
                 <TrackStep active title="Dispatched" desc="Guntur, AP" time="08:00 AM" />
                 <TrackStep active title="In Transit" desc="Nearing Hyderabad Outskirts" time="Now" isCurrent />
                 <TrackStep title="Warehouse Arrival" desc="Kompally Godown" time="Est. 02:30 PM" />
              </div>
           </div>
        </div>

      </div>
    </div>
  );
}

function TrackStep({ active, title, desc, time, isCurrent = false }: any) {
  return (
    <div className="relative flex items-start gap-4">
      <div className={`w-6 h-6 rounded-full flex items-center justify-center shrink-0 border-2 bg-white relative z-10 ${active ? 'border-emerald-500' : 'border-slate-200'}`}>
         {active && !isCurrent && <CheckCircle2 className="w-4 h-4 text-emerald-500" />}
         {isCurrent && <div className="w-2.5 h-2.5 bg-emerald-500 rounded-full animate-pulse"></div>}
      </div>
      <div className="flex-1 pb-1">
         <div className="flex justify-between items-start">
            <div className={`font-bold text-sm ${active ? 'text-slate-900' : 'text-slate-400'}`}>{title}</div>
            <div className={`text-[10px] font-bold ${isCurrent ? 'text-emerald-600' : 'text-slate-400'}`}>{time}</div>
         </div>
         <div className={`text-xs mt-0.5 ${active ? 'text-slate-600' : 'text-slate-400'}`}>{desc}</div>
      </div>
    </div>
  );
}
