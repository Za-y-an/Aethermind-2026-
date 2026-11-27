import React, { useState, useRef, useLayoutEffect } from 'react';
import { X, ShieldCheck, Check, Store, LayoutList, PieChart } from 'lucide-react';
import gsap from 'gsap';

const APPLICANTS = [
  { id: 'app1', shop: 'Rahim Store', type: 'Mudi Dokan', reqAmount: 50000, aiScore: 72, grossRoi: 12, platformFee: 2 },
  { id: 'app2', shop: 'Mayer Doa Tea', type: 'Tea Stall', reqAmount: 15000, aiScore: 85, grossRoi: 10, platformFee: 1.5 },
  { id: 'app3', shop: 'Hasan Traders', type: 'Wholesale', reqAmount: 200000, aiScore: 68, grossRoi: 14, platformFee: 2.5 },
];

export default function DealFlow() {
  const [queue, setQueue] = useState(APPLICANTS);
  const cardRef = useRef(null);

  useLayoutEffect(() => {
    if (queue.length > 0) {
      const ctx = gsap.context(() => {
        gsap.fromTo(
          cardRef.current,
          { scale: 0.95, opacity: 0, x: 0, rotate: 0 },
          { scale: 1, opacity: 1, x: 0, rotate: 0, duration: 0.4, ease: "back.out(1.5)" }
        );
      });
      return () => ctx.revert();
    }
  }, [queue]);

  const handleSwipe = (direction) => {
    gsap.to(cardRef.current, {
      x: direction === 'right' ? 200 : -200,
      opacity: 0,
      rotate: direction === 'right' ? 10 : -10,
      duration: 0.3,
      onComplete: () => setQueue(prev => prev.slice(1))
    });
  };

  if (queue.length === 0) {
    return (
      <div className="flex min-h-[60vh] flex-col items-center justify-center max-w-md mx-auto text-center">
        <div className="flex h-20 w-20 items-center justify-center rounded-full bg-slate-200 mb-6"><LayoutList className="h-10 w-10 text-slate-500"/></div>
        <h2 className="text-3xl font-black text-slate-900 mb-2">Inbox Zero</h2>
        <p className="text-base font-bold text-slate-500">You've reviewed all pending P2P capital requests.</p>
        <button onClick={() => setQueue(APPLICANTS)} className="mt-8 rounded-full border-2 border-slate-200 px-8 py-3 text-sm font-bold text-slate-900 hover:bg-slate-100">Reload Feed</button>
      </div>
    );
  }

  const currentApp = queue[0];
  const netRoi = currentApp.grossRoi - currentApp.platformFee;

  return (
    <div className="flex flex-col items-center max-w-lg mx-auto pb-10">
      <div className="w-full mb-6 text-center">
        <h1 className="text-4xl font-black tracking-tighter text-slate-900 mb-2">Invest</h1>
        <p className="text-sm font-bold text-slate-500">Review AI-scored SMEs and fund them directly.</p>
      </div>

      <div ref={cardRef} className="w-full rounded-3xl border border-slate-200 bg-white shadow-xl overflow-hidden relative">
        <div className="bg-slate-900 p-8 text-white">
          <div className="flex items-center justify-between mb-8">
            <div className="flex items-center gap-2 rounded-full bg-slate-800 px-3 py-1.5 border border-slate-700">
              <Store className="h-4 w-4 text-lime-400"/>
              <span className="text-xs font-bold text-slate-300">{currentApp.type}</span>
            </div>
            <div className="flex items-center gap-1.5">
              <ShieldCheck className={`h-5 w-5 stroke-[2.5] ${currentApp.aiScore > 75 ? 'text-lime-400' : 'text-white'}`} />
              <span className="text-sm font-black">Score: {currentApp.aiScore}</span>
            </div>
          </div>
          <h2 className="text-4xl font-black tracking-tighter mb-1">{currentApp.shop}</h2>
          <p className="text-sm font-bold text-slate-400">Seeking 6-Month Term</p>
        </div>

        <div className="p-8">
          <div className="mb-6 rounded-2xl bg-slate-50 p-6 border border-slate-100 text-center">
             <p className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-2">Requested Amount</p>
             <p className="text-4xl font-black text-slate-900 tabular-nums">৳ {currentApp.reqAmount.toLocaleString('en-IN')}</p>
          </div>

          <div className="grid grid-cols-2 gap-4 mb-8">
             <div className="rounded-2xl bg-slate-50 p-4 border border-slate-100">
               <p className="text-xs font-bold text-slate-500 mb-1">Gross Yield</p>
               <p className="text-xl font-black text-slate-900">{currentApp.grossRoi}%</p>
             </div>
             <div className="rounded-2xl bg-slate-50 p-4 border border-slate-100 flex items-center justify-between">
               <div>
                 <p className="text-xs font-bold text-slate-500 mb-1">Platform Fee</p>
                 <p className="text-xl font-black text-rose-500">-{currentApp.platformFee}%</p>
               </div>
               <PieChart className="h-6 w-6 text-slate-300"/>
             </div>
             <div className="col-span-2 rounded-2xl bg-lime-100 p-4 border border-lime-200 flex items-center justify-between">
               <p className="text-sm font-bold text-lime-900">Your Net ROI</p>
               <p className="text-2xl font-black text-lime-700">{netRoi}% p.a.</p>
             </div>
          </div>

          <div className="flex items-center justify-center gap-6">
            <button onClick={() => handleSwipe('left')} className="flex h-20 w-20 items-center justify-center rounded-full border-2 border-slate-200 bg-white text-slate-400 hover:border-slate-900 hover:text-slate-900 transition-all shadow-sm active:scale-95">
              <X className="h-10 w-10 stroke-[2.5]"/>
            </button>
            <button onClick={() => handleSwipe('right')} className="flex h-24 w-24 items-center justify-center rounded-full bg-lime-400 text-slate-900 shadow-md hover:bg-lime-500 transition-all active:scale-95">
              <Check className="h-12 w-12 stroke-[3]"/>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
