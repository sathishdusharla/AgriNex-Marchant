import React, { useState } from 'react';
import { MainView, Requirement } from '../types';
import { Plus, Clock, MapPin, Search, ChevronRight, BarChart2 } from 'lucide-react';

const mockRequirements: Requirement[] = [
  {
    id: 'REQ-101',
    cropName: 'Turmeric (Finger)',
    quantityRequired: 50,
    grade: 'A',
    expectedPrice: '₹12,000 - ₹14,000 / Q',
    deliveryLocation: 'Nizamabad, TS',
    validity: 'Expiring in 5 days',
    status: 'Active',
    responses: 12
  },
  {
    id: 'REQ-102',
    cropName: 'Maize',
    quantityRequired: 200,
    grade: 'Standard',
    expectedPrice: 'Market Rate',
    deliveryLocation: 'Hyderabad, TS',
    validity: 'Expiring in 10 days',
    status: 'Active',
    responses: 4
  }
];

export default function Requirements({ navigate }: { navigate: (view: MainView) => void }) {
  const [activeTab, setActiveTab] = useState<'active'|'closed'>('active');

  return (
    <div className="flex-1 flex flex-col bg-slate-50 relative h-full">
      {/* Header */}
      <div className="bg-white px-5 pt-6 pb-4 border-b border-slate-100 z-10 sticky top-0 shadow-sm">
        <h1 className="text-2xl font-display font-bold text-slate-900 mb-1">Procurement</h1>
        <p className="text-sm font-medium text-slate-500 mb-4">Manage your open crop requirements</p>
        
        <div className="flex bg-slate-100 p-1 rounded-xl">
           <button 
             onClick={() => setActiveTab('active')} 
             className={`flex-1 py-2 text-sm font-bold rounded-lg transition-all ${activeTab === 'active' ? 'bg-white shadow-sm text-slate-900' : 'text-slate-500'}`}
           >
             Active Reqs
           </button>
           <button 
             onClick={() => setActiveTab('closed')} 
             className={`flex-1 py-2 text-sm font-bold rounded-lg transition-all ${activeTab === 'closed' ? 'bg-white shadow-sm text-slate-900' : 'text-slate-500'}`}
           >
             Past Reqs
           </button>
        </div>
      </div>

      <div className="flex-1 p-5 overflow-y-auto pb-32">
         {activeTab === 'active' && mockRequirements.map(req => (
           <div key={req.id} className="bg-white rounded-2xl border border-slate-200 shadow-sm p-4 mb-4">
              <div className="flex justify-between items-start mb-3">
                 <div>
                   <h3 className="font-bold font-display text-lg text-slate-900">{req.cropName}</h3>
                   <span className="text-[10px] font-bold text-slate-400">ID: {req.id}</span>
                 </div>
                 <div className="bg-emerald-50 border border-emerald-100 text-emerald-700 px-2.5 py-1 rounded-md text-[10px] font-bold uppercase tracking-wider">
                   {req.status}
                 </div>
              </div>

              <div className="grid grid-cols-2 gap-3 mb-4">
                 <div className="bg-slate-50 rounded-xl p-2.5 border border-slate-100">
                    <div className="text-[10px] text-slate-500 font-bold uppercase mb-0.5">Quantity / Grade</div>
                    <div className="font-bold text-sm text-slate-800">{req.quantityRequired} Tons • {req.grade}</div>
                 </div>
                 <div className="bg-slate-50 rounded-xl p-2.5 border border-slate-100">
                    <div className="text-[10px] text-slate-500 font-bold uppercase mb-0.5">Expected Price</div>
                    <div className="font-bold text-sm text-slate-800">{req.expectedPrice}</div>
                 </div>
              </div>

              <div className="flex items-center justify-between text-xs font-semibold text-slate-500 mb-4 pb-4 border-b border-slate-100">
                 <div className="flex items-center gap-1"><MapPin className="w-3.5 h-3.5 text-slate-400" /> {req.deliveryLocation}</div>
                 <div className="flex items-center gap-1 text-amber-600"><Clock className="w-3.5 h-3.5" /> {req.validity}</div>
              </div>

              <div className="flex items-center justify-between">
                 <div className="flex items-center gap-2">
                   <div className="flex -space-x-2">
                      <div className="w-7 h-7 rounded-full bg-blue-100 border-2 border-white flex items-center justify-center text-[10px] font-bold text-blue-700">R</div>
                      <div className="w-7 h-7 rounded-full bg-rose-100 border-2 border-white flex items-center justify-center text-[10px] font-bold text-rose-700">S</div>
                      <div className="w-7 h-7 rounded-full bg-amber-100 border-2 border-white flex items-center justify-center text-[10px] font-bold text-amber-700">K</div>
                   </div>
                   <span className="text-xs font-bold text-slate-600">{req.responses} Offers Received</span>
                 </div>
                 <button className="bg-slate-900 text-white font-bold text-xs px-3 py-2 rounded-lg hover:bg-slate-800">
                   View Offers
                 </button>
              </div>
           </div>
         ))}

         {activeTab === 'closed' && (
           <div className="flex flex-col items-center justify-center py-12 text-slate-400">
             <BarChart2 className="w-12 h-12 mb-3 text-slate-300" />
             <p className="font-medium text-sm">No closed requirements yet</p>
           </div>
         )}
      </div>

      {/* Floating Action Button */}
      {activeTab === 'active' && (
        <div className="absolute bottom-24 right-5">
           <button className="bg-emerald-600 shadow-[0_10px_20px_rgba(16,185,129,0.4)] text-white w-14 h-14 rounded-full flex items-center justify-center hover:scale-105 active:scale-95 transition-all outline outline-4 outline-white">
             <Plus className="w-7 h-7" />
           </button>
        </div>
      )}
    </div>
  );
}
