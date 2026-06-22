import React, { useState } from 'react';
import { MainView, CropListing } from '../types';
import { Search, Filter, MapPin, ShieldCheck, Star, ChevronDown, Package } from 'lucide-react';

const mockListings: CropListing[] = [
  {
    id: '1',
    cropName: 'Premium Basmati Rice',
    image: 'https://images.unsplash.com/photo-1586201375761-83865001e8ac?auto=format&fit=crop&q=80&w=400',
    farmerName: 'Venkat Rao',
    location: 'Warangal, TS',
    quantity: 40,
    price: 3200,
    grade: 'A',
    harvestDate: 'Oct 2025',
    verified: true,
    moisture: 12
  },
  {
    id: '2',
    cropName: 'Organic Cotton (BT)',
    image: 'https://images.unsplash.com/photo-1595180425712-41baef9ddab2?auto=format&fit=crop&q=80&w=400',
    farmerName: 'Ramesh Patel',
    location: 'Surat, GJ',
    quantity: 120,
    price: 7200,
    grade: 'A',
    harvestDate: 'Nov 2025',
    verified: true,
    moisture: 8
  },
  {
    id: '3',
    cropName: 'Red Chilli (Teja)',
    image: 'https://images.unsplash.com/photo-1623863717282-eeb6696fb10b?auto=format&fit=crop&q=80&w=400',
    farmerName: 'Srinivas Reddy',
    location: 'Guntur, AP',
    quantity: 15,
    price: 21000,
    grade: 'B',
    harvestDate: 'Processing',
    verified: false,
    moisture: 10
  }
];

export default function Marketplace({ navigate }: { navigate: (view: MainView) => void }) {
  const [searchTerm, setSearchTerm] = useState('');

  return (
    <div className="flex-1 flex flex-col bg-slate-50 relative h-full">
      {/* Header */}
      <div className="bg-white px-5 pt-6 pb-4 border-b border-slate-100 z-10 sticky top-0 shadow-sm">
        <h1 className="text-2xl font-display font-bold text-slate-900 mb-4">Discover Crops</h1>
        
        <div className="flex gap-2">
          <div className="flex-1 relative">
            <Search className="w-5 h-5 absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
            <input 
              type="text" 
              placeholder="Search crops, locations..." 
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full bg-slate-50 border border-slate-200 rounded-xl pl-10 pr-4 py-3 font-medium text-sm text-slate-800 outline-none focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500 transition-all shadow-inner"
            />
          </div>
          <button className="w-12 h-[46px] bg-slate-900 rounded-xl flex items-center justify-center shrink-0 shadow-md">
            <Filter className="w-5 h-5 text-white" />
          </button>
        </div>

        {/* Quick Filters */}
        <div className="flex gap-2 mt-4 overflow-x-auto no-scrollbar mask-fade pb-1">
          {['All Crops', 'Verified Only', 'Grade A', '< 500km', 'Harvesting Soon'].map((f, i) => (
            <button key={i} className={`px-4 py-1.5 rounded-full border text-xs font-bold whitespace-nowrap transition-colors ${i === 0 ? 'bg-emerald-600 border-emerald-600 text-white' : 'bg-white border-slate-200 text-slate-600 hover:bg-slate-50'}`}>
              {f}
            </button>
          ))}
        </div>
      </div>

      <div className="flex-1 overflow-y-auto p-5 pb-32 space-y-4">
        {mockListings.map(listing => (
           <div key={listing.id} className="bg-white rounded-[1.5rem] border border-slate-100 shadow-sm overflow-hidden flex flex-col">
              <div className="h-32 relative w-full bg-slate-200">
                <img src={listing.image} alt={listing.cropName} className="w-full h-full object-cover" />
                {listing.verified && (
                  <div className="absolute top-2 left-2 bg-emerald-500 text-white text-[10px] font-bold px-2 py-1 rounded-md flex items-center gap-1 shadow-md">
                     <ShieldCheck className="w-3 h-3" /> VERIFIED
                  </div>
                )}
                <div className="absolute top-2 right-2 bg-black/60 backdrop-blur-sm text-white text-[10px] font-bold px-2 py-1 rounded-md">
                   Grade {listing.grade}
                </div>
              </div>
              
              <div className="p-4">
                 <div className="flex justify-between items-start mb-1">
                    <h3 className="font-bold font-display text-lg text-slate-900 leading-tight">{listing.cropName}</h3>
                    <div className="text-right">
                       <span className="font-bold text-lg text-emerald-600 leading-none">₹{listing.price.toLocaleString()}</span>
                       <span className="text-[10px] text-slate-500 block">/ Quintal</span>
                    </div>
                 </div>

                 <div className="flex items-center gap-1.5 text-xs text-slate-500 font-medium mb-3">
                    <MapPin className="w-3.5 h-3.5 text-slate-400" />
                    <span>{listing.farmerName} • {listing.location}</span>
                 </div>

                 <div className="grid grid-cols-2 gap-2 mb-4 bg-slate-50 rounded-xl p-3 border border-slate-100/50">
                    <div>
                      <span className="text-[10px] text-slate-500 font-bold uppercase tracking-wider block mb-0.5">Avail. Qty</span>
                      <span className="font-bold text-sm text-slate-800 flex items-center gap-1">
                        <Package className="w-3.5 h-3.5 text-slate-400" /> {listing.quantity} Tons
                      </span>
                    </div>
                    <div>
                      <span className="text-[10px] text-slate-500 font-bold uppercase tracking-wider block mb-0.5">Harvest</span>
                      <span className="font-bold text-sm text-slate-800">{listing.harvestDate}</span>
                    </div>
                 </div>

                 <div className="flex gap-2">
                    <button className="w-12 h-11 border border-slate-200 rounded-xl flex items-center justify-center text-slate-400 hover:text-rose-500 hover:border-rose-200 hover:bg-rose-50 transition-colors">
                      <Star className="w-5 h-5" />
                    </button>
                    <button onClick={() => navigate('farmer-profile')} className="flex-1 bg-slate-900 text-white font-bold rounded-xl h-11 text-sm shadow-md hover:bg-slate-800 transition-colors">
                      Contact Farmer
                    </button>
                 </div>
              </div>
           </div>
        ))}
      </div>
    </div>
  );
}
