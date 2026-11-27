import React, { useState } from 'react';
import { FileText, CheckCircle2, Camera, Upload } from 'lucide-react';

const INITIAL_CUSTOMERS = [
  { id: 'c1', name: 'Md. Hasan', phone: '+8801711***001', due: 2400, hasProof: true },
  { id: 'c2', name: 'Karim Enterprise', phone: '+8801711***002', due: 3500, hasProof: false },
  { id: 'c3', name: 'Rahim Store', phone: '+8801711***003', due: 1800, hasProof: false },
];

export default function DuesTracker() {
  const [customers, setCustomers] = useState(INITIAL_CUSTOMERS);
  const [uploadingId, setUploadingId] = useState(null);
  
  const totalOutstanding = customers.reduce((sum, c) => sum + c.due, 0);

  const handleUploadProof = (id) => {
    setUploadingId(id);
    setTimeout(() => {
      setCustomers(prev => prev.map(c => c.id === id ? { ...c, hasProof: true } : c));
      setUploadingId(null);
    }, 1500);
  };

  return (
    <div className="space-y-6 max-w-5xl mx-auto">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
        <div>
          <h1 className="text-4xl md:text-5xl font-black tracking-tighter text-slate-900 mb-2">Invoices & Dues</h1>
          <p className="text-base font-bold text-slate-500">Automate Baki collection and upload physical Chalans to boost your AI Score.</p>
        </div>
        <div className="flex items-center gap-6 rounded-3xl bg-slate-900 px-8 py-6 text-white shadow-lg w-full md:w-auto">
          <div>
            <p className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-1">Total Outstanding</p>
            <p className="text-4xl font-black tabular-nums">৳ {totalOutstanding.toLocaleString('en-IN')}</p>
          </div>
        </div>
      </div>

      <div className="space-y-4">
        {customers.map((c) => (
          <div key={c.id} className="flex flex-col lg:flex-row lg:items-center justify-between gap-6 rounded-3xl border border-slate-200 bg-white p-6 shadow-sm hover:shadow-md transition-shadow">
            
            <div className="flex items-center gap-5">
               <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-full bg-slate-100 font-black text-slate-900 text-2xl">{c.name.charAt(0)}</div>
               <div>
                 <p className="text-2xl font-black text-slate-900 leading-tight">{c.name}</p>
                 <div className="flex items-center gap-2 mt-1">
                   <p className="text-sm font-bold text-slate-500">{c.phone}</p>
                   {c.hasProof ? (
                     <span className="inline-flex items-center gap-1 rounded-full bg-lime-100 px-2 py-0.5 text-[10px] font-bold text-lime-800 uppercase tracking-wider border border-lime-200"><CheckCircle2 className="h-3 w-3"/> Proof Verified</span>
                   ) : (
                     <span className="inline-flex items-center gap-1 rounded-full bg-slate-100 px-2 py-0.5 text-[10px] font-bold text-slate-500 uppercase tracking-wider border border-slate-200"><Camera className="h-3 w-3"/> No Proof</span>
                   )}
                 </div>
               </div>
            </div>
            
            <div className="flex flex-col sm:flex-row sm:items-center gap-4 lg:gap-6 w-full lg:w-auto">
              <div className="rounded-2xl bg-rose-50 px-6 py-4 w-full sm:w-auto text-center sm:text-left">
                <p className="text-xs font-bold text-rose-500 uppercase tracking-wider mb-1">Amount Due</p>
                <p className="text-2xl font-black text-rose-600 tabular-nums">৳ {c.due.toLocaleString('en-IN')}</p>
              </div>
              
              <div className="flex flex-col sm:flex-row gap-2 w-full lg:w-auto">
                {!c.hasProof && (
                  <button onClick={() => handleUploadProof(c.id)} disabled={uploadingId === c.id} className="flex-1 sm:flex-none flex items-center justify-center gap-2 rounded-full border-2 border-slate-200 bg-white px-6 py-4 text-sm font-bold text-slate-900 hover:bg-slate-50 transition-colors disabled:opacity-70">
                    {uploadingId === c.id ? <Upload className="h-4 w-4 animate-bounce"/> : <Camera className="h-4 w-4"/>} 
                    {uploadingId === c.id ? 'Scanning...' : 'Upload Chalan'}
                  </button>
                )}
                <button className="flex-1 sm:flex-none flex items-center justify-center gap-2 rounded-full bg-slate-900 px-6 py-4 text-sm font-bold text-white hover:bg-slate-800 shadow-md transition-transform active:scale-95">
                  <FileText className="h-4 w-4"/> Invoice
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
