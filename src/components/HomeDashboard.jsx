import React from 'react';
import { TrendingUp, ShieldCheck, PieChart } from 'lucide-react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

const data = [ { name: 'Mon', sales: 4000 }, { name: 'Tue', sales: 3000 }, { name: 'Wed', sales: 2000 }, { name: 'Thu', sales: 2780 }, { name: 'Fri', sales: 1890 }, { name: 'Sat', sales: 2390 }, { name: 'Sun', sales: 3490 } ];

export default function HomeDashboard() {
  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
        <div className="flex flex-col justify-between rounded-3xl border border-slate-200 bg-white p-8 shadow-sm">
          <div className="flex items-start justify-between">
            <span className="text-sm font-bold text-slate-500">Today's Sales</span>
            <div className="flex h-12 w-12 items-center justify-center rounded-full bg-slate-100 text-slate-900"><TrendingUp className="h-6 w-6"/></div>
          </div>
          <div className="mt-8">
            <h3 className="text-5xl font-black tracking-tighter text-slate-900">৳ 12,450</h3>
            <span className="mt-3 inline-block rounded-full bg-lime-100 px-3 py-1 text-xs font-bold text-lime-900">+14% vs yesterday</span>
          </div>
        </div>

        <div className="flex flex-col justify-between rounded-3xl border border-slate-200 bg-white p-8 shadow-sm">
          <div className="flex items-start justify-between">
            <span className="text-sm font-bold text-slate-500">Platform Fees (0.5% per Txn)</span>
            <div className="flex h-12 w-12 items-center justify-center rounded-full bg-slate-100 text-slate-900"><PieChart className="h-6 w-6"/></div>
          </div>
          <div className="mt-8">
            <h3 className="text-5xl font-black tracking-tighter text-slate-900">৳ 62.25</h3>
            <span className="mt-3 inline-block rounded-full bg-slate-100 px-3 py-1 text-xs font-bold text-slate-600">Deducted from Digital Sales</span>
          </div>
        </div>

        <div className="flex flex-col justify-between rounded-3xl bg-slate-900 p-8 shadow-md text-white">
          <div className="flex items-start justify-between">
            <span className="text-sm font-bold text-slate-300">ML Credit Score</span>
            <div className="flex h-12 w-12 items-center justify-center rounded-full bg-lime-400 text-slate-900"><ShieldCheck className="h-6 w-6 stroke-[2.5]"/></div>
          </div>
          <div className="mt-8">
            <div className="flex items-baseline gap-2">
              <h3 className="text-6xl font-black tracking-tighter text-white">72</h3>
              <span className="text-xl font-bold text-slate-400">/ 100</span>
            </div>
            <div className="mt-5 h-3 w-full rounded-full bg-slate-800">
              <div className="h-full w-[72%] rounded-full bg-lime-400 shadow-[0_0_10px_rgba(163,230,53,0.5)]" />
            </div>
          </div>
        </div>
      </div>

      <div className="rounded-3xl border border-slate-200 bg-white p-8 shadow-sm">
        <h2 className="text-2xl font-black tracking-tight text-slate-900 mb-6">7-Day Cash Flow</h2>
        <div className="h-72 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={data} margin={{ top: 10, right: 10, left: 0, bottom: 0 }}>
              <defs><linearGradient id="colorSales" x1="0" y1="0" x2="0" y2="1"><stop offset="5%" stopColor="#a3e635" stopOpacity={0.5}/><stop offset="95%" stopColor="#a3e635" stopOpacity={0}/></linearGradient></defs>
              <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" vertical={false} />
              <XAxis dataKey="name" stroke="#64748b" fontSize={14} fontWeight={700} tickLine={false} axisLine={false} dy={10} />
              <YAxis stroke="#64748b" fontSize={14} fontWeight={700} tickLine={false} axisLine={false} dx={-10} tickFormatter={(v) => `৳${v}`} />
              <Tooltip contentStyle={{ borderRadius: '16px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)', fontWeight: 700 }} />
              <Area type="monotone" dataKey="sales" stroke="#65a30d" strokeWidth={4} fillOpacity={1} fill="url(#colorSales)" />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
}
