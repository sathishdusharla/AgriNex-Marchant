import React, { useState } from 'react';
import { MainView, Deal } from '../types';
import { Handshake, Search, Truck, CheckCircle2, ChevronRight, FileText, ArrowLeft, MessageSquare, ShieldCheck } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

const mockDeals: Deal[] = [
  {
    id: 'DL-202',
    cropName: 'Premium Basmati Rice',
    farmerName: 'Venkat Rao',
    quantity: 40,
    agreedPrice: 3150,
    status: 'Negotiation',
    date: 'Jun 05, 2026',
    qualityScore: 92
  },
  {
    id: 'DL-198',
    cropName: 'Organic Cotton (BT)',
    farmerName: 'Ramesh Patel',
    quantity: 120,
    agreedPrice: 7100,
    status: 'Verification',
    date: 'Jun 01, 2026',
    qualityScore: 88
  },
  {
    id: 'DL-175',
    cropName: 'Soya Bean',
    farmerName: 'Anil Kumar',
    quantity: 80,
    agreedPrice: 4200,
    status: 'Transit',
    date: 'May 28, 2026',
    qualityScore: 95
  }
];

export default function Deals({ navigate }: { navigate: (view: MainView) => void }) {
  const [selectedDeal, setSelectedDeal] = useState<Deal | null>(null);

  if (selectedDeal) {
    return <DealDetail deal={selectedDeal} onBack={() => setSelectedDeal(null)} />;
  }

  return (
    <div className="flex-1 flex flex-col bg-slate-50 relative h-full">
      <div className="bg-white px-5 pt-6 pb-4 border-b border-slate-100 z-10 sticky top-0 shadow-sm">
        <h1 className="text-2xl font-display font-bold text-slate-900 mb-4">My Deals</h1>
        <div className="relative">
          <Search className="w-5 h-5 absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
          <input 
            type="text" 
            placeholder="Search deals by ID, crop..." 
            className="w-full bg-slate-50 border border-slate-200 rounded-xl pl-10 pr-4 py-3 font-medium text-sm text-slate-800 outline-none focus:border-emerald-500 shadow-inner"
          />
        </div>
      </div>

      <div className="flex-1 p-5 overflow-y-auto pb-32 space-y-4">
        {mockDeals.map(deal => (
          <button 
            key={deal.id} 
            onClick={() => setSelectedDeal(deal)}
            className="w-full bg-white rounded-2xl border border-slate-200 shadow-sm p-4 text-left hover:border-emerald-300 transition-all flex flex-col"
          >
             <div className="flex justify-between items-start mb-2">
                <div>
                   <h3 className="font-bold font-display text-lg text-slate-900 leading-tight">{deal.cropName}</h3>
                   <span className="text-[11px] font-bold text-slate-400">ID: {deal.id} • {deal.date}</span>
                </div>
                <StatusBadge status={deal.status} />
             </div>

             <div className="flex justify-between items-end mt-2 pt-3 border-t border-slate-100">
                <div>
                   <div className="text-[10px] uppercase font-bold text-slate-500 tracking-wider">Farmer</div>
                   <div className="text-sm font-semibold text-slate-800">{deal.farmerName}</div>
                </div>
                <div className="text-right">
                   <div className="text-[10px] uppercase font-bold text-slate-500 tracking-wider">Qty & Price</div>
                   <div className="text-sm font-bold text-emerald-700">{deal.quantity}T @ ₹{deal.agreedPrice}/Q</div>
                </div>
             </div>
          </button>
        ))}
      </div>
    </div>
  );
}

function DealDetail({ deal, onBack }: { deal: Deal, onBack: () => void }) {
  return (
    <motion.div initial={{ x: '100%' }} animate={{ x: 0 }} exit={{ x: '100%' }} transition={{ type: 'spring', damping: 25, stiffness: 200 }} className="absolute inset-0 z-50 bg-slate-50 flex flex-col">
      {/* Header */}
      <div className="bg-white px-5 pt-6 pb-4 border-b border-slate-100 sticky top-0 flex items-center gap-3">
        <button onClick={onBack} className="w-10 h-10 bg-slate-50 rounded-full flex items-center justify-center hover:bg-slate-100 border border-slate-200">
          <ArrowLeft className="w-5 h-5 text-slate-700" />
        </button>
        <div>
          <h1 className="text-lg font-display font-bold text-slate-900 leading-tight">Deal {deal.id}</h1>
          <span className="text-xs font-semibold text-slate-500">{deal.cropName}</span>
        </div>
      </div>

      <div className="flex-1 overflow-y-auto p-5 pb-24 space-y-5">
        
        {/* Deal Summary */}
        <div className="bg-white rounded-[1.5rem] border border-slate-200 shadow-sm p-5">
           <div className="flex justify-between items-center mb-4">
             <div className="font-bold text-slate-800">Status</div>
             <StatusBadge status={deal.status} />
           </div>

           <div className="grid grid-cols-2 gap-4 mb-4">
              <div>
                <span className="text-[10px] uppercase font-bold text-slate-500 tracking-wider block">Quantity Requested</span>
                <span className="font-bold text-slate-800 text-lg">{deal.quantity} Tons</span>
              </div>
              <div>
                <span className="text-[10px] uppercase font-bold text-slate-500 tracking-wider block">My Offer Price</span>
                <span className="font-bold text-slate-800 text-lg">₹{deal.agreedPrice} <span className="text-xs text-slate-500">/Q</span></span>
              </div>
           </div>

           {deal.status === 'Negotiation' && (
             <div className="bg-amber-50 border border-amber-100 rounded-xl p-3 flex flex-col gap-2">
                <span className="text-xs font-bold text-amber-800">Pending Counter Offer via Chat</span>
                <button className="bg-amber-600 text-white font-bold py-2.5 rounded-lg text-sm shadow-sm active:scale-95">Revise Offer Amount</button>
             </div>
           )}
        </div>

        {/* Timeline */}
        <div className="bg-white rounded-[1.5rem] border border-slate-200 shadow-sm p-5">
           <h3 className="font-bold font-display text-slate-900 mb-4">Procurement Timeline</h3>
           
           <div className="relative border-l-2 border-slate-100 ml-3 space-y-6 pb-2">
              <TimelineItem active title="Offer Submitted" desc={`₹${deal.agreedPrice}/Q counter sent`} date="Jun 05" icon={<Handshake className="w-4 h-4 text-white" />} color="bg-emerald-500" />
              <TimelineItem active={deal.status !== 'Negotiation'} title="Quality Verification" desc="Field Agent dispatched" icon={<ShieldCheck className="w-4 h-4 text-slate-400" />} color="bg-slate-200 text-slate-400" />
              <TimelineItem active={false} title="Advance Payment" desc="Escrow funding pending" icon={<FileText className="w-4 h-4 text-slate-400" />} color="bg-slate-200 text-slate-400" />
              <TimelineItem active={false} title="In Transit" desc="Logistics assigned" icon={<Truck className="w-4 h-4 text-slate-400" />} color="bg-slate-200 text-slate-400" />
           </div>
        </div>

      </div>

      {/* Floating Action */}
      <div className="absolute bottom-5 left-5 right-5 flex gap-3 z-20">
         <button className="w-14 h-14 bg-white border-2 border-emerald-600 text-emerald-600 rounded-2xl flex items-center justify-center shadow-lg active:scale-95 transition-transform">
           <MessageSquare className="w-6 h-6" />
         </button>
         <button className="flex-1 bg-emerald-600 text-white font-bold rounded-2xl shadow-[0_10px_20px_rgba(16,185,129,0.3)] flex items-center justify-center text-lg active:scale-95 transition-transform">
           Approve Deal
         </button>
      </div>

    </motion.div>
  );
}

function StatusBadge({ status }: { status: string }) {
  let color = 'bg-slate-100 text-slate-700 border-slate-200';
  if (status === 'Negotiation') color = 'bg-amber-100 text-amber-700 border-amber-200';
  if (status === 'Verification') color = 'bg-blue-100 text-blue-700 border-blue-200';
  if (status === 'Transit') color = 'bg-indigo-100 text-indigo-700 border-indigo-200';
  if (status === 'Completed') color = 'bg-emerald-100 text-emerald-700 border-emerald-200';

  return (
    <span className={`px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider rounded-md border ${color}`}>
      {status}
    </span>
  );
}

function TimelineItem({ active, title, desc, date, icon, color }: { active: boolean, title: string, desc: string, date?: string, icon: React.ReactNode, color: string }) {
  return (
    <div className="relative pl-6">
      <div className={`absolute -left-[9px] top-0.5 w-4 h-4 rounded-full border-2 border-white flex items-center justify-center ${color}`}>
         {active && <div className="w-2 h-2 rounded-full bg-white"></div>}
      </div>
      <div className="flex justify-between items-start">
         <div>
            <h4 className={`font-bold text-sm ${active ? 'text-slate-900' : 'text-slate-400'}`}>{title}</h4>
            <p className={`text-xs mt-0.5 ${active ? 'text-slate-600' : 'text-slate-400'}`}>{desc}</p>
         </div>
         {date && <span className="text-[10px] font-bold text-slate-400">{date}</span>}
      </div>
    </div>
  );
}
