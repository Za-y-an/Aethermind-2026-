import React, { useLayoutEffect, useRef } from 'react';
import { Briefcase, TrendingUp, PieChart } from 'lucide-react';
import gsap from 'gsap';

export default function Portfolio() {
  const containerRef = useRef(null);

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(".port-item", { y: 20, opacity: 0 }, { y: 0, opacity: 1, duration: 0.5, stagger: 0.1, ease: "power2.out" });
    }, containerRef);
    return () => ctx.revert();
  }, []);

  return (
    <div ref={containerRef} className="space-y-6 max-w-5xl mx-auto">
      <div className="mb-10 port-item">
        <h1 className="text-4xl md:text-5xl font-black tracking-tighter text-slate-900 mb-2">My Portfolio</h1>
        <p className="text-base font-bold text-slate-500">Track your P2P investments, net yields, and platform fees.</p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 mb-8">
        <div className="port-item flex flex-col justify-between rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
          <div className="flex items-center gap-3 mb-4">
            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-slate-100"><Briefcase className="h-5 w-5 text-slate-900"/></div>
            <span className="text-sm font-bold text-slate-500">Total Deployed</span>
          </div>
          <p className="text-4xl font-black text-slate-900 tabular-nums">৳ 2.5M</p>
        </div>
        
        <div className="port-item flex flex-col justify-between rounded-3xl border border-slate-200 bg-slate-900 p-6 shadow-sm text-white">
          <div className="flex items-center gap-3 mb-4">
            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-lime-400 text-slate-900"><TrendingUp className="h-5 w-5 stroke-[2.5]"/></div>
            <span className="text-sm font-bold text-slate-300">Net Avg. Yield</span>
          </div>
          <p className="text-4xl font-black text-white">10.5%</p>
        </div>

        <div className="port-item flex flex-col justify-between rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
          <div className="flex items-center gap-3 mb-4">
            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-rose-50"><PieChart className="h-5 w-5 text-rose-500"/></div>
            <span className="text-sm font-bold text-slate-500">Platform Fees Paid</span>
          </div>
          <p className="text-4xl font-black text-slate-900 tabular-nums">৳ 37.5K</p>
          <span className="mt-2 inline-block text-[10px] font-bold text-slate-400 uppercase">CrediKhata Cut (1.5%)</span>
        </div>
      </div>

      <div className="port-item rounded-3xl border border-slate-200 bg-white shadow-sm overflow-hidden">
        <div className="border-b border-slate-100 bg-slate-50 px-6 py-4">
          <h2 className="text-sm font-black uppercase tracking-wider text-slate-500">Active P2P Contracts</h2>
        </div>
        <div className="divide-y divide-slate-100">
          {[
            { id: 1, name: 'Bismillah Traders', amount: 150000, yield: '10.5%', status: 'Repaying On-Time' },
            { id: 2, name: 'Sumi Fashion', amount: 75000, yield: '9.0%', status: 'Repaying On-Time' },
            { id: 3, name: 'Khan Wholesale', amount: 300000, yield: '12.0%', status: 'Processing' }
          ].map(inv => (
            <div key={inv.id} className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 px-6 py-5 hover:bg-slate-50 transition-colors">
              <div>
                <p className="text-lg font-black text-slate-900">{inv.name}</p>
                <p className="text-xs font-bold text-lime-600 mt-1">{inv.status}</p>
              </div>
              <div className="flex items-center gap-6">
                <div className="text-right">
                  <p className="text-xs font-bold text-slate-500 uppercase mb-0.5">Net ROI</p>
                  <p className="text-sm font-black text-slate-900">{inv.yield}</p>
                </div>
                <div className="text-right">
                  <p className="text-xl font-black text-slate-900 tabular-nums">৳ {inv.amount.toLocaleString('en-IN')}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
