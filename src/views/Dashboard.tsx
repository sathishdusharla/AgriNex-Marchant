import React from 'react';
import { MainView } from '../types';
import { motion } from 'motion/react';
import { Bell, MapPin, TrendingUp, Handshake, MessageSquare, ClipboardList, PackageSearch, CreditCard, ShieldCheck, ChevronRight } from 'lucide-react';

export default function Dashboard({ navigate }: { navigate: (view: MainView) => void }) {
  return (
    <div className="flex-1 overflow-y-auto no-scrollbar pb-32 bg-slate-50">
      {/* Header Profile */}
      <div className="bg-slate-900 text-white pt-6 pb-6 px-6 rounded-b-[2rem] shadow-md relative overflow-hidden">
         <div className="absolute top-0 right-0 w-64 h-64 bg-emerald-500/10 blur-[40px] rounded-full"></div>
         
         <div className="flex justify-between items-center relative z-10 mb-4">
           <img src="/agrinex_W.png" alt="AgriNex-Marchant" className="h-6 w-auto" />
           <button className="relative w-10 h-10 bg-white/10 backdrop-blur-md rounded-full flex items-center justify-center border border-white/10 hover:bg-white/20 transition-all">
             <Bell className="w-5 h-5 text-white" />
             <div className="absolute top-2 right-2.5 w-2 h-2 bg-red-500 rounded-full border border-slate-900"></div>
           </button>
         </div>
         
         <div className="flex justify-between items-start relative z-10">
           <div className="flex items-center gap-4">
             <div className="w-14 h-14 bg-emerald-100 rounded-[1.2rem] flex items-center justify-center text-emerald-800 font-bold text-xl border-[3px] border-emerald-500 shadow-md">
               RB
             </div>
             <div>
               <h1 className="text-xl font-display font-bold">Rajesh Bansal</h1>
               <p className="text-sm text-slate-300 font-medium tracking-wide">AgriCorp Logistics Ltd.</p>
               <div className="flex items-center gap-1 text-xs text-emerald-400 mt-1 font-semibold">
                 <MapPin className="w-3.5 h-3.5" />
                 Pune, Maharashtra
               </div>
             </div>
           </div>
         </div>
      </div>

      <div className="px-5 mt-6 mb-8 space-y-6">
        
        {/* Key Metrics */}
        <div>
          <div className="grid grid-cols-2 gap-3">
             <MetricCard title="Active Req." value="12" subtitle="+2 Responses" icon={<ClipboardList className="w-4 h-4 text-amber-600" />} color="bg-amber-50" border="border-amber-100" />
             <MetricCard title="Pending Deals" value="4" subtitle="In Negotiation" icon={<Handshake className="w-4 h-4 text-blue-600" />} color="bg-blue-50" border="border-blue-100" />
             <MetricCard title="Procurement Vol." value="450" subtitle="Tons This Month" icon={<TrendingUp className="w-4 h-4 text-emerald-600" />} color="bg-emerald-50" border="border-emerald-100" />
             <MetricCard title="Total Spend" value="₹24.5L" subtitle="MTD Purchase" icon={<CreditCard className="w-4 h-4 text-purple-600" />} color="bg-purple-50" border="border-purple-100" />
          </div>
        </div>

        {/* Quick Actions Grid */}
        <div>
          <h2 className="text-lg font-bold font-display text-slate-800 mb-3">Quick Actions</h2>
          <div className="grid grid-cols-3 gap-3">
            <ActionBtn icon={<ClipboardList className="w-6 h-6 text-emerald-600" />} label="Post Req." onClick={() => navigate('requirements')} />
            <ActionBtn icon={<PackageSearch className="w-6 h-6 text-blue-600" />} label="Market" onClick={() => navigate('marketplace')} />
            <ActionBtn icon={<Handshake className="w-6 h-6 text-amber-600" />} label="My Deals" onClick={() => navigate('deals')} />
            <ActionBtn icon={<MessageSquare className="w-6 h-6 text-purple-600" />} label="Chat" onClick={() => navigate('chat')} />
            <ActionBtn icon={<ShieldCheck className="w-6 h-6 text-rose-600" />} label="Quality" onClick={() => navigate('verification')} />
            <ActionBtn icon={<CreditCard className="w-6 h-6 text-slate-600" />} label="Payments" onClick={() => navigate('payment')} />
          </div>
        </div>

        {/* Market Insights */}
        <div>
          <div className="flex justify-between items-end mb-3">
             <h2 className="text-lg font-bold font-display text-slate-800">Market Insights</h2>
             <button onClick={() => navigate('analytics')} className="text-emerald-600 text-xs font-bold hover:underline">View All</button>
          </div>
          
          <div className="bg-white rounded-2xl p-4 border border-slate-100 shadow-sm space-y-4">
             <InsightRow crop="Wheat" trend="up" price="₹2,200/Q" diff="+2.4%" />
             <InsightRow crop="Cotton" trend="down" price="₹7,100/Q" diff="-1.2%" />
             <InsightRow crop="Soybean" trend="up" price="₹4,500/Q" diff="+0.8%" />
          </div>
        </div>

      </div>
    </div>
  );
}

function MetricCard({ title, value, subtitle, icon, color, border }: { title: string, value: string, subtitle: string, icon: React.ReactNode, color: string, border: string }) {
  return (
    <div className={`p-4 rounded-2xl ${color} border ${border} flex flex-col`}>
       <div className="w-8 h-8 rounded-full bg-white flex items-center justify-center shadow-sm mb-2">{icon}</div>
       <div className="text-2xl font-bold font-display text-slate-900 leading-none mb-1">{value}</div>
       <div className="text-xs font-bold text-slate-800">{title}</div>
       <div className="text-[10px] font-semibold text-slate-500 mt-0.5">{subtitle}</div>
    </div>
  );
}

function ActionBtn({ icon, label, onClick }: { icon: React.ReactNode, label: string, onClick: () => void }) {
  return (
    <button onClick={onClick} className="bg-white border border-slate-100 shadow-sm rounded-2xl p-3 flex flex-col items-center gap-2 hover:border-slate-300 hover:shadow-md transition-all active:scale-95">
      <div className="bg-slate-50 w-12 h-12 rounded-full flex items-center justify-center">{icon}</div>
      <span className="text-[11px] font-bold text-slate-700 text-center leading-tight">{label}</span>
    </button>
  );
}

function InsightRow({ crop, trend, price, diff }: { crop: string, trend: 'up' | 'down', price: string, diff: string }) {
  return (
    <div className="flex justify-between items-center pb-3 border-b border-slate-50 last:border-0 last:pb-0">
      <div className="flex items-center gap-3">
         <div className={`w-8 h-8 rounded-full flex items-center justify-center ${trend === 'up' ? 'bg-emerald-100 text-emerald-600' : 'bg-red-100 text-red-600'}`}>
           <TrendingUp className={`w-4 h-4 ${trend === 'down' ? 'rotate-180' : ''}`} />
         </div>
         <span className="font-bold text-slate-800">{crop}</span>
      </div>
      <div className="text-right">
        <div className="font-bold font-display text-sm text-slate-900">{price}</div>
        <div className={`text-[10px] font-bold ${trend === 'up' ? 'text-emerald-600' : 'text-red-600'}`}>{diff} vs Last Week</div>
      </div>
    </div>
  );
}
