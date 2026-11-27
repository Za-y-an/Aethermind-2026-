import React, { useEffect, useState } from 'react';
import { Home, Mic, BookOpen, Landmark, User, ShieldCheck, LogOut, Layers } from 'lucide-react';
import Lenis from '@studio-freight/lenis';
import AuthKYC from './components/AuthKYC';
import HomeDashboard from './components/HomeDashboard';
import OmniLedger from './components/OmniLedger';
import DuesTracker from './components/DuesTracker';
import PartnerCredit from './components/PartnerCredit';
import DealFlow from './components/DealFlow';
import Portfolio from './components/Portfolio';

const SME_TABS = [
  { id: 'Home', label: 'Dashboard', icon: Home },
  { id: 'Ledger', label: 'Omni Ledger', icon: Mic },
  { id: 'Dues', label: 'Invoices & Dues', icon: BookOpen },
  { id: 'Loan', label: 'Capital Requests', icon: Landmark },
];

const INVESTOR_TABS = [
  { id: 'DealFlow', label: 'Invest / Swipe', icon: Layers },
  { id: 'Portfolio', label: 'My Portfolio', icon: Landmark },
];

export default function App() {
  const [user, setUser] = useState(null); 
  const [activeTab, setActiveTab] = useState('');

  useEffect(() => {
    const lenis = new Lenis({ duration: 1.2, orientation: 'vertical', smoothWheel: true });
    function raf(time) { lenis.raf(time); requestAnimationFrame(raf); }
    requestAnimationFrame(raf);
    return () => lenis.destroy();
  }, []);

  const handleLogin = (loggedInUser) => {
    setUser(loggedInUser);
    setActiveTab(loggedInUser.role === 'SME' ? 'Home' : 'DealFlow');
  };

  if (!user) {
    return <AuthKYC onLogin={handleLogin} />;
  }

  const tabs = user.role === 'SME' ? SME_TABS : INVESTOR_TABS;
  const currentTab = tabs.find(t => t.id === activeTab) || tabs[0];

  return (
    <div className="min-h-screen w-full bg-slate-50 font-sans text-slate-900 selection:bg-lime-400 selection:text-slate-900">
      
      {/* WISE STYLE TOP NAV */}
      <header className="sticky top-0 z-50 w-full bg-slate-900 text-white shadow-md">
        <div className="max-w-7xl mx-auto px-4 md:px-8 h-20 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-lime-400 text-slate-900">
              <ShieldCheck className="h-6 w-6 stroke-[2.5]"/>
            </div>
            <span className="text-2xl font-black tracking-tighter hidden sm:block">CrediKhata</span>
          </div>

          <nav className="hidden md:flex items-center gap-2">
            {tabs.map(tab => {
              const Icon = tab.icon;
              const isActive = activeTab === tab.id;
              return (
                <button key={tab.id} onClick={() => setActiveTab(tab.id)} className={`flex items-center gap-2 px-5 py-2.5 rounded-full font-bold transition-colors ${isActive ? 'bg-lime-400 text-slate-900' : 'text-slate-300 hover:bg-slate-800 hover:text-white'}`}>
                  <Icon className="h-4 w-4 stroke-[2.5]"/> {tab.label}
                </button>
              );
            })}
          </nav>

          <div className="flex items-center gap-4">
            <div className="hidden sm:flex items-center gap-3 text-right border-r border-slate-700 pr-4">
              <div>
                <p className="text-sm font-bold text-white leading-tight">{user.name}</p>
                <p className="text-xs font-bold text-lime-400">{user.role === 'SME' ? 'Shopkeeper' : 'Individual Investor'}</p>
              </div>
              <div className="flex h-10 w-10 items-center justify-center rounded-full bg-slate-800"><User className="h-5 w-5"/></div>
            </div>
            <button onClick={() => setUser(null)} className="flex h-10 w-10 items-center justify-center rounded-full bg-slate-800 hover:bg-slate-700 transition-colors text-white" title="Log Out">
              <LogOut className="h-4 w-4 stroke-[2.5]"/>
            </button>
          </div>
        </div>
      </header>

      {/* MOBILE SCROLLABLE NAV */}
      <div className="md:hidden bg-slate-900 border-t border-slate-800 overflow-x-auto hide-scrollbar">
        <div className="flex px-4 py-3 gap-2">
          {tabs.map(tab => (
            <button key={tab.id} onClick={() => setActiveTab(tab.id)} className={`flex-shrink-0 px-4 py-2 rounded-full text-sm font-bold transition-colors ${activeTab === tab.id ? 'bg-lime-400 text-slate-900' : 'text-slate-300 bg-slate-800'}`}>
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      {/* DYNAMIC CONTENT ROUTING */}
      <main className="max-w-7xl mx-auto px-4 md:px-8 py-8 min-h-[80vh]">
        <div className="mb-8">
          <h1 className="text-3xl md:text-4xl font-black tracking-tighter text-slate-900">{currentTab.label}</h1>
        </div>
        
        {activeTab === 'Home' && <HomeDashboard onNavigate={setActiveTab} />}
        {activeTab === 'Ledger' && <OmniLedger />}
        {activeTab === 'Dues' && <DuesTracker />}
        {activeTab === 'Loan' && <PartnerCredit />}
        {activeTab === 'DealFlow' && <DealFlow />}
        {activeTab === 'Portfolio' && <Portfolio />}
      </main>
    </div>
  );
}
