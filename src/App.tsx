import { useState } from 'react';
import { AppState, MainView } from './types';
import Onboarding from './views/Onboarding';
import Auth from './views/Auth';
import MainLayout from './views/MainLayout';

export default function App() {
  const [appState, setAppState] = useState<AppState>('onboarding');

  return (
    <div className="h-[100dvh] w-full bg-white font-sans text-slate-900 overflow-hidden flex flex-col relative">
        {/* Dynamic View Rendering */}
        {appState === 'onboarding' && <Onboarding onComplete={() => setAppState('auth')} />}
        {appState === 'auth' && <Auth onLogin={() => setAppState('main')} />}
        {appState === 'main' && <MainLayout onLogout={() => setAppState('onboarding')} />}
    </div>
  );
}
