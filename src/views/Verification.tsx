import React from 'react';
import { MainView } from '../types';
import { ShieldCheck, CheckCircle2, FileText, ChevronLeft, Droplets, MapPin, Search } from 'lucide-react';
import { motion } from 'motion/react';

export default function Verification({ navigate }: { navigate: (view: MainView) => void }) {
  return (
    <div className="flex-1 flex flex-col bg-slate-50 relative h-full">
      <div className="bg-white px-5 pt-6 pb-4 border-b border-slate-100 sticky top-0 z-10 shadow-sm flex items-center gap-3">
        <button onClick={() => navigate('dashboard')} className="p-2 -ml-2 rounded-full hover:bg-slate-100">
           <ChevronLeft className="w-6 h-6 text-slate-700" />
        </button>
        <div>
          <h1 className="text-xl font-display font-bold text-slate-900 leading-tight">Quality Reports</h1>
          <span className="text-xs font-semibold text-slate-500">Field Agent Verifications</span>
        </div>
      </div>

      <div className="flex-1 overflow-y-auto p-5 pb-24 space-y-4">
        
        <ReportCard 
           id="VR-8829"
           crop="Premium Basmati Rice" 
           farmer="Venkat Rao"
           date="Jun 05, 2026"
           score={92}
           grade="A"
           moisture="11%"
           status="Approved"
        />

        <ReportCard 
           id="VR-8810"
           crop="Organic Cotton (BT)" 
           farmer="Ramesh Patel"
           date="Jun 01, 2026"
           score={88}
           grade="A"
           moisture="8%"
           status="Approved"
        />

      </div>
    </div>
  );
}

function ReportCard({ id, crop, farmer, date, score, grade, moisture, status }: any) {
  return (
    <div className="bg-white rounded-[1.5rem] border border-slate-200 shadow-sm p-4">
       <div className="flex justify-between items-start mb-3 border-b border-slate-100 pb-3">
          <div>
            <div className="flex items-center gap-1.5 mb-1">
               <ShieldCheck className="w-4 h-4 text-emerald-500" />
               <span className="font-bold text-slate-900 text-sm">Report {id}</span>
            </div>
            <h3 className="font-bold font-display text-lg text-slate-800">{crop}</h3>
            <span className="text-xs font-semibold text-slate-500">Farmer: {farmer}</span>
          </div>
          <div className="text-right">
             <div className="text-[10px] uppercase font-bold text-slate-400 tracking-wider mb-1">{date}</div>
             <div className="inline-flex bg-emerald-100 text-emerald-700 px-2 py-0.5 rounded-md text-[10px] font-bold uppercase tracking-wider items-center gap-1">
                <CheckCircle2 className="w-3 h-3" /> {status}
             </div>
          </div>
       </div>

       <div className="grid grid-cols-3 gap-2 mb-4">
          <div className="bg-slate-50 rounded-xl p-2 text-center border border-slate-100">
             <span className="text-[10px] uppercase font-bold text-slate-500 block">Score</span>
             <span className="font-bold text-lg text-emerald-600">{score}/100</span>
          </div>
          <div className="bg-slate-50 rounded-xl p-2 text-center border border-slate-100">
             <span className="text-[10px] uppercase font-bold text-slate-500 block">Grade</span>
             <span className="font-bold text-lg text-slate-800">{grade}</span>
          </div>
          <div className="bg-slate-50 rounded-xl p-2 text-center border border-slate-100">
             <span className="text-[10px] uppercase font-bold text-slate-500 block">Moisture</span>
             <span className="font-bold text-lg text-slate-800 flex items-center justify-center gap-1">
               <Droplets className="w-4 h-4 text-blue-400" /> {moisture}
             </span>
          </div>
       </div>

       <div className="flex gap-2">
          <button className="flex-1 border border-slate-200 text-slate-700 font-bold text-xs py-2.5 rounded-lg flex items-center justify-center gap-1.5 hover:bg-slate-50">
             <FileText className="w-4 h-4" /> View Full PDF
          </button>
       </div>
    </div>
  );
}
