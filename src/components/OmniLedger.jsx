import React, { useState, useRef, useLayoutEffect } from 'react';
import { Mic, Sparkles, Check, SmartphoneNfc, Wifi, Keyboard, Send } from 'lucide-react';
import gsap from 'gsap';

export default function OmniLedger() {
  const [mode, setMode] = useState('VOICE'); // 'VOICE', 'MFS', or 'MANUAL'
  const [isListening, setIsListening] = useState(false);
  const [extractedData, setExtractedData] = useState(null);
  const [webhookData, setWebhookData] = useState(null);
  const [manualText, setManualText] = useState('');
  
  const containerRef = useRef(null);
  
  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(".fade-in-up", { y: 20, opacity: 0 }, { y: 0, opacity: 1, duration: 0.5, stagger: 0.1, ease: "power3.out" });
    }, containerRef);
    return () => ctx.revert();
  }, [extractedData, webhookData, mode]);

  const handleStartVoice = () => {
    setIsListening(true);
    setTimeout(() => {
      setIsListening(false);
      setExtractedData({ customer: 'Rahim', item: 'Rice (5kg)', total: 300, paid: 200, due: 100, type: 'Cash Sale' });
    }, 3000);
  };

  const handleManualSubmit = (e) => {
    e.preventDefault();
    if (!manualText.trim()) return;
    setExtractedData({ customer: 'Parsed from Text', item: manualText, total: 500, paid: 500, due: 0, type: 'Manual Entry' });
  };

  return (
    <div ref={containerRef} className="flex flex-col items-center w-full max-w-2xl mx-auto">
      
      {(!extractedData && !webhookData) && (
        <div className="flex bg-slate-200 p-1.5 rounded-full mb-12 fade-in-up w-full sm:w-auto">
          <button onClick={() => setMode('VOICE')} className={`flex-1 sm:px-6 py-2.5 rounded-full text-sm font-black transition-all ${mode === 'VOICE' ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-500 hover:text-slate-900'}`}>
            Voice (Cash)
          </button>
          <button onClick={() => setMode('MANUAL')} className={`flex-1 sm:px-6 py-2.5 rounded-full text-sm font-black transition-all ${mode === 'MANUAL' ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-500 hover:text-slate-900'}`}>
            Text Entry
          </button>
          <button onClick={() => setMode('MFS')} className={`flex-1 sm:px-6 py-2.5 rounded-full text-sm font-black transition-all ${mode === 'MFS' ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-500 hover:text-slate-900'}`}>
            MFS API
          </button>
        </div>
      )}

      {mode === 'VOICE' && !extractedData && (
        <div className="flex flex-col items-center text-center fade-in-up w-full pt-10">
          <h1 className="text-5xl font-black tracking-tighter text-slate-900 mb-4">{isListening ? 'Listening...' : 'Voice Ledger'}</h1>
          <p className="text-slate-500 font-bold text-base h-6">{isListening ? 'Extracting via NLP...' : 'Tap the microphone to log a cash transaction'}</p>
          <div className="relative mt-20 mb-20 flex items-center justify-center">
            {isListening && (
              <>
                <div className="absolute h-56 w-56 rounded-full bg-lime-200 animate-ping opacity-50" />
                <div className="absolute h-48 w-48 rounded-full bg-lime-300 animate-ping opacity-75" />
              </>
            )}
            <button onClick={handleStartVoice} className="relative z-10 flex h-40 w-40 items-center justify-center rounded-full bg-lime-400 text-slate-900 shadow-xl transition-transform hover:scale-105 active:scale-95">
              <Mic className="h-16 w-16 stroke-[2.5]"/>
            </button>
          </div>
        </div>
      )}

      {mode === 'MANUAL' && !extractedData && (
        <div className="flex flex-col items-center text-center fade-in-up w-full pt-4">
          <div className="flex h-16 w-16 items-center justify-center rounded-full bg-slate-200 mb-6">
            <Keyboard className="h-8 w-8 text-slate-600 stroke-[2]"/>
          </div>
          <h1 className="text-4xl font-black tracking-tighter text-slate-900 mb-2">Manual Entry</h1>
          <p className="text-slate-500 font-bold text-sm mb-10">Type the transaction details naturally. Our AI will parse the data.</p>
          
          <form onSubmit={handleManualSubmit} className="w-full relative">
            <input 
              type="text" 
              value={manualText}
              onChange={(e) => setManualText(e.target.value)}
              placeholder="e.g. Sold 5kg rice to Rahim for 300 tk" 
              className="w-full bg-white border-2 border-slate-200 rounded-3xl pl-6 pr-16 py-6 text-lg font-bold text-slate-900 focus:outline-none focus:border-lime-400 shadow-sm"
            />
            <button type="submit" className="absolute right-3 top-3 bottom-3 aspect-square rounded-2xl bg-lime-400 flex items-center justify-center text-slate-900 hover:bg-lime-500 transition-colors">
              <Send className="h-6 w-6 stroke-[2.5] ml-1"/>
            </button>
          </form>
        </div>
      )}

      {mode === 'MFS' && !webhookData && (
        <div className="flex flex-col items-center text-center fade-in-up w-full pt-10">
          <h1 className="text-5xl font-black tracking-tighter text-slate-900 mb-4">API Webhooks</h1>
          <p className="text-slate-500 font-bold text-base h-6 mb-12">Listening for incoming digital payments...</p>
          <div className="relative flex items-center justify-center h-48 w-48 rounded-full border-4 border-dashed border-slate-300 mb-12">
            <Wifi className="h-16 w-16 text-slate-300 animate-pulse stroke-[2.5]"/>
            <div className="absolute -top-4 -right-4 h-12 w-12 rounded-full bg-pink-500 flex items-center justify-center shadow-lg animate-bounce">
              <SmartphoneNfc className="h-6 w-6 text-white"/>
            </div>
          </div>
          <button onClick={() => setWebhookData({ customer: '01711***892', trxId: '9F3A2B1C', total: 1200, type: 'bKash Merchant Payment' })} className="rounded-full bg-slate-900 px-8 py-4 text-sm font-black text-white hover:bg-slate-800 transition-transform active:scale-95">
            Simulate Incoming bKash Payment
          </button>
        </div>
      )}

      {extractedData && (
        <div className="fade-in-up w-full overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-xl">
          <div className="flex items-center justify-between border-b border-slate-100 px-8 py-6 bg-slate-50">
            <div className="flex items-center gap-4">
              <div className="flex h-14 w-14 items-center justify-center rounded-full bg-lime-400 text-slate-900"><Sparkles className="h-7 w-7 stroke-[2.5]"/></div>
              <div>
                <h2 className="text-2xl font-black tracking-tighter text-slate-900">NLP Success</h2>
                <p className="text-sm font-bold text-slate-500">{extractedData.type}</p>
              </div>
            </div>
          </div>
          <div className="p-8">
            <div className="grid grid-cols-2 gap-4">
              <div className="rounded-3xl bg-slate-50 p-5 border border-slate-100">
                <p className="text-sm font-bold text-slate-500 mb-1">Customer</p>
                <p className="text-xl font-black text-slate-900">{extractedData.customer}</p>
              </div>
              <div className="rounded-3xl bg-slate-50 p-5 border border-slate-100">
                <p className="text-sm font-bold text-slate-500 mb-1">Item</p>
                <p className="text-xl font-black text-slate-900">{extractedData.item}</p>
              </div>
              <div className="col-span-2 rounded-3xl bg-slate-900 p-6 flex items-center justify-between text-white">
                <p className="text-lg font-bold">Total Amount</p>
                <p className="text-4xl font-black tabular-nums">৳ {extractedData.total}</p>
              </div>
            </div>
          </div>
          <div className="grid grid-cols-2 gap-4 border-t border-slate-100 p-6 bg-slate-50">
            <button onClick={() => { setExtractedData(null); setManualText(''); }} className="rounded-full border-2 border-slate-200 bg-white py-4 text-base font-bold text-slate-900 hover:bg-slate-100 transition-colors">Discard</button>
            <button onClick={() => { setExtractedData(null); setManualText(''); }} className="rounded-full bg-lime-400 py-4 text-base font-black text-slate-900 hover:bg-lime-500 shadow-md transition-transform active:scale-95 flex items-center justify-center gap-2"><Check className="h-5 w-5 stroke-[3]"/> Confirm & Save</button>
          </div>
        </div>
      )}

      {webhookData && (
        <div className="fade-in-up w-full overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-xl">
          <div className="flex items-center gap-4 border-b border-slate-100 px-8 py-6 bg-slate-50">
            <div className="flex h-14 w-14 items-center justify-center rounded-full bg-pink-100 text-pink-600"><SmartphoneNfc className="h-7 w-7 stroke-[2.5]"/></div>
            <div>
              <h2 className="text-2xl font-black tracking-tighter text-slate-900">Webhook Received</h2>
              <p className="text-sm font-bold text-slate-500">{webhookData.type}</p>
            </div>
          </div>
          <div className="p-8">
            <div className="grid grid-cols-2 gap-4">
              <div className="rounded-3xl bg-slate-50 p-5 border border-slate-100"><p className="text-sm font-bold text-slate-500 mb-1">MFS Account</p><p className="text-xl font-black text-slate-900">{webhookData.customer}</p></div>
              <div className="rounded-3xl bg-slate-50 p-5 border border-slate-100"><p className="text-sm font-bold text-slate-500 mb-1">TrxID</p><p className="text-xl font-black text-slate-900">{webhookData.trxId}</p></div>
              <div className="col-span-2 rounded-3xl bg-slate-900 p-6 flex items-center justify-between text-white"><p className="text-lg font-bold">Auto-Logged Amount</p><p className="text-4xl font-black tabular-nums text-lime-400">৳ {webhookData.total}</p></div>
            </div>
          </div>
          <div className="flex border-t border-slate-100 p-6 bg-slate-50">
            <button onClick={() => setWebhookData(null)} className="w-full rounded-full bg-slate-900 py-4 text-base font-black text-white hover:bg-slate-800 shadow-md transition-transform active:scale-95 flex items-center justify-center gap-2"><Check className="h-5 w-5 stroke-[3]"/> Acknowledge</button>
          </div>
        </div>
      )}
    </div>
  );
}
