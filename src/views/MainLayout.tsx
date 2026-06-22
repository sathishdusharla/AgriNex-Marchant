import React, { useState } from 'react';
import { MainView } from '../types';
import { Home, Search, ClipboardList, Handshake, MessageSquare, User, BarChart3, Bell } from 'lucide-react';
import Dashboard from './Dashboard';
import Marketplace from './Marketplace';
import Requirements from './Requirements';
import Deals from './Deals';
import Profile from './Profile';
import Analytics from './Analytics';
import Chat from './Chat';
import Tracking from './Tracking';
import Payment from './Payment';
import Verification from './Verification';
import FarmerProfile from './FarmerProfile';

export default function MainLayout({ onLogout }: { onLogout: () => void }) {
  const [currentView, setCurrentView] = useState<MainView>('dashboard');
  
  return (
    <div className="flex-1 flex flex-col bg-slate-50 w-full relative overflow-hidden">
      
      {/* Dynamic Content Area */}
      <div className="flex-1 w-full h-full relative z-0 flex flex-col overflow-hidden">
        <div className="w-full max-w-lg md:max-w-2xl lg:max-w-4xl mx-auto flex-1 flex flex-col h-full overflow-hidden relative">
          {currentView === 'dashboard' && <Dashboard navigate={setCurrentView} />}
          {currentView === 'marketplace' && <Marketplace navigate={setCurrentView} />}
          {currentView === 'requirements' && <Requirements navigate={setCurrentView} />}
          {currentView === 'deals' && <Deals navigate={setCurrentView} />}
          {currentView === 'profile' && <Profile onLogout={onLogout} />}
          {currentView === 'analytics' && <Analytics navigate={setCurrentView} />}
          {currentView === 'chat' && <Chat navigate={setCurrentView} />}
          {currentView === 'tracking' && <Tracking navigate={setCurrentView} />}
          {currentView === 'payment' && <Payment navigate={setCurrentView} />}
          {currentView === 'verification' && <Verification navigate={setCurrentView} />}
          {currentView === 'farmer-profile' && <FarmerProfile navigate={setCurrentView} />}
          
          {/* Default safety fallback layout */}
          <div className="hidden">
             <PlaceholderView view={currentView} navigate={setCurrentView} />
          </div>
        </div>
      </div>

      {/* Modern Bottom Navigation */}
      <div className="absolute bottom-0 left-0 w-full z-50 pointer-events-none" style={{ paddingBottom: 'env(safe-area-inset-bottom)' }}>
        <div className="w-full h-full absolute inset-0 bg-white/90 backdrop-blur-2xl border-t border-slate-200 shadow-[0_-10px_40px_rgba(0,0,0,0.03)] pointer-events-auto"></div>
        <div className="w-full max-w-lg md:max-w-2xl lg:max-w-4xl mx-auto px-4 md:px-6 py-4 flex justify-between items-center relative z-10 pointer-events-auto">
          <NavBtn active={currentView === 'dashboard'} onClick={() => setCurrentView('dashboard')} icon={<Home className="w-6 h-6" />} label="Home" />
          <NavBtn active={currentView === 'marketplace'} onClick={() => setCurrentView('marketplace')} icon={<Search className="w-6 h-6" />} label="Discover" />
          
          <div className="relative -top-5 shrink-0 flex flex-col items-center">
             <button 
               onClick={() => setCurrentView('requirements')}
               className="bg-emerald-600 shadow-[0_10px_20px_rgba(16,185,129,0.3)] text-white w-14 h-14 rounded-full flex items-center justify-center active:scale-95 transition-all"
             >
               <ClipboardList className="w-7 h-7" />
             </button>
             <span className="absolute -bottom-5 whitespace-nowrap text-center text-[10px] font-bold tracking-wide text-slate-500">Post</span>
          </div>
          
          <NavBtn active={currentView === 'deals'} onClick={() => setCurrentView('deals')} icon={<Handshake className="w-6 h-6" />} label="Deals" />
          <NavBtn active={currentView === 'profile'} onClick={() => setCurrentView('profile')} icon={<User className="w-6 h-6" />} label="Profile" />
        </div>
      </div>
    </div>
  );
}

function NavBtn({ active, onClick, icon, label }: { active: boolean, onClick: () => void, icon: React.ReactNode, label: string }) {
  return (
    <button 
      onClick={onClick}
      className={`flex flex-col items-center gap-1.5 px-3 py-1 transition-all group ${active ? 'text-emerald-700' : 'text-slate-400 hover:text-slate-600'}`}
    >
      <div className={`${active ? 'scale-110 drop-shadow-sm' : 'group-hover:scale-105'} transition-transform`}>
        {icon}
      </div>
      <span className="text-[10px] font-bold tracking-wide">{label}</span>
      {active && <div className="absolute -bottom-2 md:-bottom-3 w-1 h-1 bg-emerald-600 rounded-full"></div>}
    </button>
  );
}

function PlaceholderView({ view, navigate }: { view: string, navigate: any }) {
  return (
    <div className="flex flex-col items-center justify-center h-full p-8 text-center text-slate-500 max-w-md mx-auto">
      <h2 className="text-2xl font-bold font-display text-slate-900 mb-2 capitalize">{view.replace('-', ' ')}</h2>
      <p className="mb-6 font-medium">This module is part of the professional procurement ecosystem.</p>
      <button onClick={() => navigate('dashboard')} className="bg-slate-900 text-white px-6 py-3 rounded-xl font-bold hover:bg-slate-800">Return Home</button>
    </div>
  );
}
