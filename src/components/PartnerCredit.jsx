import React, { useState, useLayoutEffect, useRef } from 'react';
import { Landmark, ShieldCheck, ArrowRight, Check, FileText, Users, Building2 } from 'lucide-react';
import gsap from 'gsap';

const PARTNER_BANKS = [
  {
    id: 'city-bank',
    name: 'City Bank SME Desk',
    program: 'Working Capital Nano-Loan',
    rate: '9.0% p.a.',
    maxLimit: '৳ 2,00,000',
    minScore: 65,
    originationFee: '1.0%',
  },
  {
    id: 'brac-bank',
    name: 'BRAC Bank Uddokta',
    program: 'Ledger-Backed Micro Credit',
    rate: '9.5% p.a.',
    maxLimit: '৳ 1,50,000',
    minScore: 60,
    originationFee: '1.2%',
  },
  {
    id: 'ebl',
    name: 'Eastern Bank (EBL)',
    program: 'MSME Inventory Booster',
    rate: '8.75% p.a.',
    maxLimit: '৳ 3,00,000',
    minScore: 70,
    originationFee: '1.0%',
  },
];

export default function PartnerCredit() {
  const [channel, setChannel] = useState('INVESTOR'); // 'INVESTOR' or 'BANK'
  const [selectedBankId, setSelectedBankId] = useState(PARTNER_BANKS[0].id);
  const [publishedTarget, setPublishedTarget] = useState(null); // null | { channel, bankName, amount, term }
  const [amount, setAmount] = useState('50000');
  const [term, setTerm] = useState('6');
  const containerRef = useRef(null);

  const aiTrustScore = 72;
  const selectedBank = PARTNER_BANKS.find((b) => b.id === selectedBankId) || PARTNER_BANKS[0];

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.credit-item',
        { y: 20, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.5, stagger: 0.08, ease: 'power2.out' }
      );
    }, containerRef);
    return () => ctx.revert();
  }, []);

  const numericAmount = Math.max(0, parseInt(amount, 10) || 0);

  const handleSubmitRequest = () => {
    setPublishedTarget({
      channel,
      bankName: channel === 'BANK' ? selectedBank.name : 'CrediKhata Investor Feed',
      amount: numericAmount,
      term,
    });
  };

  return (
    <div ref={containerRef} className="space-y-8 max-w-5xl mx-auto">
      <div className="flex flex-col gap-2 mb-8 credit-item">
        <h1 className="text-4xl md:text-5xl font-black tracking-tighter text-slate-900">
          Capital Requests
        </h1>
        <p className="text-base font-bold text-slate-500">
          Publish your funding request to individual investors or apply directly to partnered banks.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-4 credit-item">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-2">
            <h3 className="text-sm font-black uppercase tracking-wider text-slate-400">
              Create New Request
            </h3>

            {/* Dual Funding Channel Switcher */}
            <div className="inline-flex rounded-full bg-slate-200 p-1 self-start sm:self-auto">
              <button
                type="button"
                onClick={() => {
                  setChannel('INVESTOR');
                  setPublishedTarget(null);
                }}
                className={`flex items-center gap-2 rounded-full px-4 py-2 text-xs font-black transition-all ${
                  channel === 'INVESTOR'
                    ? 'bg-slate-900 text-lime-400 shadow-sm'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                <Users className="h-3.5 w-3.5"/>
                Investor Feed
              </button>
              <button
                type="button"
                onClick={() => {
                  setChannel('BANK');
                  setPublishedTarget(null);
                }}
                className={`flex items-center gap-2 rounded-full px-4 py-2 text-xs font-black transition-all ${
                  channel === 'BANK'
                    ? 'bg-slate-900 text-lime-400 shadow-sm'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                <Landmark className="h-3.5 w-3.5"/>
                Partner Banks
              </button>
            </div>
          </div>

          <div className="rounded-3xl border border-slate-200 bg-white p-8 sm:p-10 shadow-sm">
            {!publishedTarget ? (
              <div className="space-y-6">
                <div>
                  <label className="block text-xs font-black text-slate-900 mb-2 uppercase tracking-wide">
                    Amount Needed (৳)
                  </label>
                  <input
                    type="number"
                    value={amount}
                    onChange={(e) => setAmount(e.target.value)}
                    className="w-full bg-slate-50 border-2 border-slate-200 rounded-2xl px-6 py-4 text-2xl font-black text-slate-900 focus:outline-none focus:border-lime-400"
                  />
                </div>

                <div>
                  <label className="block text-xs font-black text-slate-900 mb-2 uppercase tracking-wide">
                    Repayment Term (Months)
                  </label>
                  <select
                    value={term}
                    onChange={(e) => setTerm(e.target.value)}
                    className="w-full bg-slate-50 border-2 border-slate-200 rounded-2xl px-6 py-4 text-xl font-black text-slate-900 focus:outline-none focus:border-lime-400 appearance-none"
                  >
                    <option value="3">3 Months</option>
                    <option value="6">6 Months</option>
                    <option value="12">12 Months</option>
                  </select>
                </div>

                {channel === 'BANK' ? (
                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <label className="block text-xs font-black text-slate-900 uppercase tracking-wide">
                        Select Partnered Bank ({PARTNER_BANKS.length} Available)
                      </label>
                      <span className="text-xs font-bold text-lime-700 bg-lime-100 px-3 py-1 rounded-full">
                        CrediKhata Verified Partners
                      </span>
                    </div>

                    <div className="space-y-3">
                      {PARTNER_BANKS.map((bank) => {
                        const isSelected = bank.id === selectedBankId;
                        const isEligible = aiTrustScore >= bank.minScore;
                        return (
                          <button
                            key={bank.id}
                            type="button"
                            onClick={() => setSelectedBankId(bank.id)}
                            className={`w-full text-left rounded-2xl border-2 p-5 transition-all ${
                              isSelected
                                ? 'border-slate-900 bg-slate-50 shadow-sm'
                                : 'border-slate-200 bg-white hover:border-slate-300'
                            }`}
                          >
                            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                              <div className="flex items-start gap-3.5">
                                <div
                                  className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-full ${
                                    isSelected
                                      ? 'bg-lime-400 text-slate-900'
                                      : 'bg-slate-100 text-slate-700'
                                  }`}
                                >
                                  <Building2 className="h-5 w-5 stroke-[2.5]"/>
                                </div>
                                <div>
                                  <div className="flex flex-wrap items-center gap-2">
                                    <p className="text-lg font-black text-slate-900">{bank.name}</p>
                                    {isEligible && (
                                      <span className="rounded-full bg-lime-100 px-2.5 py-0.5 text-[11px] font-black text-lime-900">
                                        Pre-Qualified
                                      </span>
                                    )}
                                  </div>
                                  <p className="text-xs font-bold text-slate-500 mt-0.5">
                                    {bank.program} • Min Score: {bank.minScore}/100
                                  </p>
                                </div>
                              </div>

                              <div className="flex sm:flex-col items-baseline sm:items-end justify-between gap-1 pl-14 sm:pl-0">
                                <span className="text-base font-black text-slate-900">
                                  {bank.rate}
                                </span>
                                <span className="text-xs font-bold text-slate-500">
                                  Up to {bank.maxLimit}
                                </span>
                              </div>
                            </div>
                          </button>
                        );
                      })}
                    </div>
                  </div>
                ) : (
                  <div className="rounded-2xl bg-slate-50 p-6 border border-slate-100 flex items-center justify-between">
                    <div>
                      <p className="text-sm font-bold text-slate-500">CrediKhata Platform Fee</p>
                      <p className="text-xs font-bold text-slate-400">
                        Deducted upon successful investor funding
                      </p>
                    </div>
                    <p className="text-xl font-black text-slate-900">1.5%</p>
                  </div>
                )}

                <button
                  type="button"
                  onClick={handleSubmitRequest}
                  className="flex w-full items-center justify-center gap-3 rounded-full bg-lime-400 py-5 mt-4 text-base font-black text-slate-900 hover:bg-lime-500 shadow-md transition-transform active:scale-95"
                >
                  {channel === 'BANK' ? (
                    <>
                      Request from {selectedBank.name} <ArrowRight className="h-6 w-6 stroke-[2.5]"/>
                    </>
                  ) : (
                    <>
                      Publish to Investor Feed <ArrowRight className="h-6 w-6 stroke-[2.5]"/>
                    </>
                  )}
                </button>
              </div>
            ) : (
              <div className="flex flex-col items-center justify-center py-10 text-center">
                <div className="flex h-20 w-20 items-center justify-center rounded-full bg-lime-100 mb-6">
                  <Check className="h-10 w-10 text-lime-600 stroke-[3]"/>
                </div>
                <h3 className="text-3xl font-black text-slate-900 mb-2">
                  {publishedTarget.channel === 'BANK' ? 'Bank Request Sent!' : 'Request Live!'}
                </h3>
                <p className="text-base font-bold text-slate-500 mb-8 max-w-md">
                  Your request for{' '}
                  <span className="text-slate-900">
                    ৳ {publishedTarget.amount.toLocaleString('en-IN')}
                  </span>{' '}
                  ({publishedTarget.term} months) has been routed to{' '}
                  <span className="text-slate-900">{publishedTarget.bankName}</span> with your
                  verified AI Trust Score.
                </p>
                <button
                  type="button"
                  onClick={() => setPublishedTarget(null)}
                  className="rounded-full border-2 border-slate-200 bg-white px-8 py-3 text-sm font-bold text-slate-900 hover:bg-slate-50"
                >
                  Create Another Request
                </button>
              </div>
            )}
          </div>
        </div>

        <div className="space-y-6 credit-item">
          <div className="flex flex-col items-center justify-center rounded-3xl border border-slate-200 bg-white p-8 shadow-sm">
            <div className="flex h-16 w-16 items-center justify-center rounded-full bg-slate-100 text-slate-900 mb-4">
              <ShieldCheck className="h-8 w-8 stroke-[2.5]"/>
            </div>
            <p className="text-sm font-bold text-slate-500 uppercase tracking-wider mb-1">
              Your AI Trust Score
            </p>
            <div className="flex items-baseline gap-1">
              <span className="text-6xl font-black tracking-tighter text-slate-900">
                {aiTrustScore}
              </span>
              <span className="text-xl font-bold text-slate-400">/100</span>
            </div>
          </div>

          <div className="flex flex-col rounded-3xl border border-slate-200 bg-slate-900 p-8 shadow-sm text-white">
            <h3 className="text-xl font-black mb-6">Profile Strength</h3>
            <div className="space-y-6">
              <div className="flex items-start gap-4">
                <Check className="h-6 w-6 text-lime-400 shrink-0"/>
                <div>
                  <p className="text-sm font-black text-white">30-Day Cash Flow</p>
                  <p className="text-xs font-bold text-slate-400 mt-1">
                    Verified via Omni Ledger
                  </p>
                </div>
              </div>
              <div className="h-px w-full bg-slate-800" />
              <div className="flex items-start gap-4">
                <FileText className="h-6 w-6 text-lime-400 shrink-0"/>
                <div>
                  <p className="text-sm font-black text-white">Chalan Proofs</p>
                  <p className="text-xs font-bold text-slate-400 mt-1">
                    2 Physical receipts uploaded
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
