import React, { useState, useRef, useLayoutEffect } from 'react';
import { Mic, Sparkles, Check } from 'lucide-react';
import gsap from 'gsap';

export default function VoiceLedger() {
  const [isListening, setIsListening] = useState(false);
  const [extractedData, setExtractedData] = useState(null);
  const containerRef = useRef(null);
  
  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(".fade-in-up", { y: 20, opacity: 0 }, { y: 0, opacity: 1, duration: 0.5, stagger: 0.1, ease: "power3.out" });
    }, containerRef);
    return () => ctx.revert();
  }, [extractedData]);

  const handleStartListening = () => {
    setIsListening(true);
    setTimeout(() => {
      setIsListening(false);
      setExtractedData({ customer: 'Rahim', item: 'Rice (5kg)', total: 300, paid: 200, due: 100, type: 'sale' });
    }, 3000);
  };

  return (
    <div ref={containerRef} className="flex min-h-[70vh] flex-col items-center justify-center">
      {!extractedData ? (
        <div className="flex flex-col items-center text-center fade-in-up w-full max-w-md">
          <h1 className="text-4xl font-black tracking-tighter text-slate-900 mb-3">
            {isListening ? 'Listening...' : 'Record Transaction'}
          </h1>
          <p className="text-slate-500 font-bold text-sm h-6">
            {isListening ? 'Extracting via NLP...' : 'Tap the microphone to speak in Bangla'}
          </p>

          <div className="relative mt-16 mb-16 flex items-center justify-center">
            {isListening && (
              <>
                <div className="absolute h-48 w-48 rounded-full bg-lime-200 animate-ping opacity-50" />
                <div className="absolute h-40 w-40 rounded-full bg-lime-300 animate-ping opacity-75" />
              </>
            )}
            <button 
              onClick={handleStartListening} 
              className="relative z-10 flex h-36 w-36 items-center justify-center rounded-full bg-lime-400 text-slate-900 shadow-lg transition-transform hover:scale-105 active:scale-95"
            >
              <Mic className="h-16 w-16 stroke-[2.5]"/>
            </button>
          </div>
        </div>
      ) : (
        <div className="fade-in-up w-full max-w-lg overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm">
          <div className="flex items-center justify-between border-b border-slate-100 px-6 py-5 bg-slate-50">
            <div className="flex items-center gap-3">
              <div className="flex h-12 w-12 items-center justify-center rounded-full bg-lime-400 text-slate-900">
                <Sparkles className="h-6 w-6 stroke-[2.5]"/>
              </div>
              <div>
                <h2 className="text-xl font-black tracking-tighter text-slate-900">NLP Success</h2>
                <p className="text-xs font-bold text-slate-500">Verify extracted data</p>
              </div>
            </div>
          </div>
          <div className="p-6">
            <div className="grid grid-cols-2 gap-4">
              <div className="rounded-2xl bg-slate-50 p-4 border border-slate-100">
                <p className="text-xs font-bold text-slate-500 mb-1">Customer</p>
                <p className="text-lg font-black text-slate-900">{extractedData.customer}</p>
              </div>
              <div className="rounded-2xl bg-slate-50 p-4 border border-slate-100">
                <p className="text-xs font-bold text-slate-500 mb-1">Item</p>
                <p className="text-lg font-black text-slate-900">{extractedData.item}</p>
              </div>
              <div className="col-span-2 rounded-2xl bg-slate-900 p-5 flex items-center justify-between text-white">
                <p className="text-sm font-bold">Total Amount</p>
                <p className="text-3xl font-black tabular-nums">৳ {extractedData.total}</p>
              </div>
            </div>
          </div>
          <div className="grid grid-cols-2 gap-3 border-t border-slate-100 p-5 bg-slate-50">
            <button onClick={() => setExtractedData(null)} className="rounded-full border border-slate-300 bg-white py-4 text-sm font-bold text-slate-900 hover:bg-slate-100">
              Discard
            </button>
            <button onClick={() => setExtractedData(null)} className="rounded-full bg-lime-400 py-4 text-sm font-black text-slate-900 hover:bg-lime-500 shadow-md flex items-center justify-center gap-2">
              <Check className="h-4 w-4 stroke-[3]"/> Confirm & Save
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
