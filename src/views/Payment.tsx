import React from 'react';
import { MainView } from '../types';
import { CreditCard, ChevronLeft, ArrowUpRight, ArrowDownLeft, FileText, Upload } from 'lucide-react';
import { motion } from 'motion/react';

export default function Payment({ navigate }: { navigate: (view: MainView) => void }) {
  return (
    <div className="flex-1 flex flex-col bg-slate-50 relative h-full">
      <div className="bg-white px-5 pt-6 pb-4 border-b border-slate-100 sticky top-0 z-10 shadow-sm flex items-center gap-3">
        <button onClick={() => navigate('dashboard')} className="p-2 -ml-2 rounded-full hover:bg-slate-100">
           <ChevronLeft className="w-6 h-6 text-slate-700" />
        </button>
        <div>
          <h1 className="text-xl font-display font-bold text-slate-900 leading-tight">Payments & Escrow</h1>
          <span className="text-xs font-semibold text-slate-500">Manage transaction workflows</span>
        </div>
      </div>

      <div className="flex-1 overflow-y-auto p-5 pb-24 space-y-5">
        
        <div className="bg-slate-900 text-white rounded-[2rem] p-6 shadow-lg relative overflow-hidden">
           <div className="absolute top-0 right-0 w-32 h-32 bg-emerald-500/20 blur-[30px] rounded-full pointer-events-none"></div>
           <span className="text-xs font-bold text-slate-400 uppercase tracking-widest block mb-1">Escrow Balance</span>
           <div className="text-4xl font-display font-bold mb-4">₹4,50,000</div>
           
           <div className="flex gap-3">
              <button className="flex-1 bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-sm py-2.5 rounded-xl flex items-center justify-center gap-1.5 transition-colors">
                <Upload className="w-4 h-4" /> Add Funds
              </button>
              <button className="w-12 h-10 bg-white/10 hover:bg-white/20 rounded-xl flex items-center justify-center transition-colors">
                 <FileText className="w-5 h-5" />
              </button>
           </div>
        </div>

        <div>
          <div className="flex justify-between items-center mb-4">
             <h3 className="font-bold font-display text-lg text-slate-900">Recent Transactions</h3>
          </div>
          
          <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden text-sm">
             <TxnRow title="Advance for DL-202" date="Today, 11:30 AM" amount="-₹2,52,000" type="out" />
             <TxnRow title="Escrow Deposit" date="Yesterday" amount="+₹5,00,000" type="in" />
             <TxnRow title="Final for DL-175" date="May 30, 2026" amount="-₹1,68,000" type="out" />
          </div>
        </div>

      </div>
    </div>
  );
}

function TxnRow({ title, date, amount, type }: any) {
  return (
    <div className="flex items-center justify-between p-4 border-b border-slate-50 last:border-0 hover:bg-slate-50 transition-colors">
       <div className="flex items-center gap-3">
          <div className={`w-10 h-10 rounded-full flex items-center justify-center ${type === 'out' ? 'bg-orange-50 text-orange-600' : 'bg-emerald-50 text-emerald-600'}`}>
             {type === 'out' ? <ArrowUpRight className="w-5 h-5" /> : <ArrowDownLeft className="w-5 h-5" />}
          </div>
          <div>
            <div className="font-bold text-slate-800">{title}</div>
            <div className="text-[10px] font-bold text-slate-400">{date}</div>
          </div>
       </div>
       <div className={`font-bold font-display ${type === 'out' ? 'text-slate-900' : 'text-emerald-600'}`}>
          {amount}
       </div>
    </div>
  );
}
