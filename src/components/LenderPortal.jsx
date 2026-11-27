import React, { useState } from 'react';
import { Building2, ShieldAlert } from 'lucide-react';

const PIPELINE = [
  { id: 'app-1', shop: 'Rahim Store', reqAmount: 50000, aiScore: 72, status: 'pending' },
  { id: 'app-2', shop: 'Mayer Doa Tea', reqAmount: 15000, aiScore: 85, status: 'approved' },
];

export default function LenderPortal() {
  const [pipeline, setPipeline] = useState(PIPELINE);

  return (
    <div className="space-y-8">
      <div className="flex items-center justify-between pb-6 border-b border-slate-200">
        <div>
          <div className="flex items-center gap-3 mb-2">
            <div className="flex h-12 w-12 items-center justify-center rounded-full bg-slate-900 text-white"><Building2 className="h-6 w-6"/></div>
            <h1 className="text-4xl font-black tracking-tighter text-slate-900">City Bank</h1>
          </div>
          <p className="text-sm font-bold text-slate-500">Underwriting Portal</p>
        </div>
      </div>

      <div className="overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm">
        <div className="grid grid-cols-12 gap-4 border-b border-slate-100 bg-slate-50 px-6 py-5 text-xs font-black uppercase tracking-wider text-slate-500">
          <div className="col-span-4">Applicant</div>
          <div className="col-span-3">Requested</div>
          <div className="col-span-2">AI Score</div>
          <div className="col-span-3 text-right">Action</div>
        </div>

        <div className="divide-y divide-slate-100">
          {pipeline.map((app) => (
            <div key={app.id} className="grid grid-cols-12 gap-4 px-6 py-5 items-center">
              <div className="col-span-4"><p className="text-lg font-black text-slate-900">{app.shop}</p></div>
              <div className="col-span-3"><p className="text-xl font-black text-slate-900 tabular-nums">৳ {app.reqAmount.toLocaleString('en-IN')}</p></div>
              <div className="col-span-2">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-slate-100 px-3 py-1 text-sm font-black text-slate-900">
                  {app.aiScore} {app.aiScore < 75 && <ShieldAlert className="h-4 w-4 text-rose-500"/>}
                </span>
              </div>
              <div className="col-span-3 text-right">
                {app.status === 'pending' ? (
                  <button onClick={() => setPipeline(prev => prev.map(a => a.id === app.id ? { ...a, status: 'approved' } : a))} className="rounded-full bg-lime-400 px-6 py-3 text-sm font-black text-slate-900 hover:bg-lime-500 transition-transform active:scale-95">Approve</button>
                ) : (
                  <span className="inline-block rounded-full bg-slate-100 px-6 py-3 text-sm font-black text-slate-400">Approved</span>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
