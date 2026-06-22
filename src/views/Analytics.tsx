import React from 'react';
import { MainView } from '../types';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, LineChart, Line, CartesianGrid, Area, AreaChart } from 'recharts';
import { TrendingUp, Users, ShoppingCart, DollarSign, Activity, Search } from 'lucide-react';

const spendData = [
  { name: 'Jan', amount: 12 }, { name: 'Feb', amount: 19 }, { name: 'Mar', amount: 15 },
  { name: 'Apr', amount: 22 }, { name: 'May', amount: 28 }, { name: 'Jun', amount: 24 }
];

const volumeData = [
  { name: 'Week 1', tons: 45 }, { name: 'Week 2', tons: 52 }, 
  { name: 'Week 3', tons: 38 }, { name: 'Week 4', tons: 60 }
];

export default function Analytics({ navigate }: { navigate: (view: MainView) => void }) {
  return (
    <div className="flex-1 overflow-y-auto no-scrollbar pb-32 bg-slate-50 relative h-full">
      <div className="bg-slate-900 text-white px-5 pt-8 pb-10 border-b border-slate-800 relative overflow-hidden">
        <h1 className="text-2xl font-display font-bold mb-1">Analytics Studio</h1>
        <p className="text-slate-400 text-sm font-medium">Business insights & trends</p>

        <div className="absolute top-10 right-0 w-64 h-64 bg-emerald-500/20 blur-[60px] rounded-full pointer-events-none"></div>
      </div>

      <div className="px-5 -mt-6 relative z-10 space-y-5">
        
        {/* KPIs Grid */}
        <div className="grid grid-cols-2 gap-3">
          <KpiCard title="Total Spend YTD" value="₹1.4 Cr" diff="+12%" icon={<DollarSign className="w-5 h-5 text-emerald-600" />} color="bg-emerald-50 text-emerald-600" />
          <KpiCard title="Active Suppliers" value="142" diff="+5%" icon={<Users className="w-5 h-5 text-blue-600" />} color="bg-blue-50 text-blue-600" />
          <KpiCard title="Total Deals" value="86" diff="+18%" icon={<ShoppingCart className="w-5 h-5 text-amber-600" />} color="bg-amber-50 text-amber-600" />
          <KpiCard title="Avg Deal Size" value="₹1.6L" diff="-2%" icon={<Activity className="w-5 h-5 text-purple-600" />} color="bg-purple-50 text-purple-600" trend="down" />
        </div>

        {/* Monthly Spend Chart */}
        <div className="bg-white rounded-[1.5rem] border border-slate-200 shadow-sm p-5">
           <div className="flex justify-between items-center mb-6">
              <h3 className="font-bold font-display text-lg text-slate-900">Procurement Spend</h3>
              <select className="bg-slate-50 border border-slate-200 text-xs font-bold text-slate-600 rounded-lg px-2 py-1 outline-none">
                 <option>2026</option>
                 <option>2025</option>
              </select>
           </div>
           
           <div className="h-48 w-full">
             <ResponsiveContainer width="100%" height="100%">
               <AreaChart data={spendData} margin={{ top: 5, right: 0, left: -20, bottom: 0 }}>
                 <defs>
                   <linearGradient id="colorAmount" x1="0" y1="0" x2="0" y2="1">
                     <stop offset="5%" stopColor="#10b981" stopOpacity={0.3}/>
                     <stop offset="95%" stopColor="#10b981" stopOpacity={0}/>
                   </linearGradient>
                 </defs>
                 <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fontSize: 10, fill: '#64748b', fontWeight: 'bold'}} dy={10} />
                 <YAxis axisLine={false} tickLine={false} tick={{fontSize: 10, fill: '#64748b', fontWeight: 'bold'}} tickFormatter={(val) => `₹${val}L`} />
                 <Tooltip cursor={{stroke: '#cbd5e1', strokeWidth: 1, strokeDasharray: '4 4'}} contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)', fontWeight: 'bold', fontSize: '12px' }} />
                 <Area type="monotone" dataKey="amount" stroke="#10b981" strokeWidth={3} fillOpacity={1} fill="url(#colorAmount)" />
               </AreaChart>
             </ResponsiveContainer>
           </div>
        </div>

        {/* Volume Bar Chart */}
        <div className="bg-white rounded-[1.5rem] border border-slate-200 shadow-sm p-5">
           <div className="flex justify-between items-center mb-6">
              <h3 className="font-bold font-display text-lg text-slate-900">Volume by Week</h3>
              <span className="text-xs font-bold text-slate-400">June 2026 (Tons)</span>
           </div>
           
           <div className="h-48 w-full">
             <ResponsiveContainer width="100%" height="100%">
               <BarChart data={volumeData} margin={{ top: 0, right: 0, left: -20, bottom: 0 }}>
                 <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fontSize: 10, fill: '#64748b', fontWeight: 'bold'}} dy={10} />
                 <YAxis axisLine={false} tickLine={false} tick={{fontSize: 10, fill: '#64748b', fontWeight: 'bold'}} />
                 <Tooltip cursor={{fill: '#f1f5f9'}} contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)', fontWeight: 'bold', fontSize: '12px' }} />
                 <Bar dataKey="tons" fill="#0f172a" radius={[6, 6, 0, 0]} barSize={30} />
               </BarChart>
             </ResponsiveContainer>
           </div>
        </div>

      </div>
    </div>
  );
}

function KpiCard({ title, value, diff, icon, color, trend = 'up' }: { title: string, value: string, diff: string, icon: React.ReactNode, color: string, trend?: 'up'|'down' }) {
  return (
    <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-4">
      <div className={`w-10 h-10 rounded-full flex items-center justify-center mb-3 ${color}`}>
        {icon}
      </div>
      <div className="text-xl font-bold font-display text-slate-900 mb-0.5">{value}</div>
      <div className="flex items-center justify-between">
         <span className="text-[10px] font-bold text-slate-500">{title}</span>
         <span className={`text-[10px] font-bold ${trend === 'up' ? 'text-emerald-600' : 'text-red-500'}`}>{diff}</span>
      </div>
    </div>
  );
}
