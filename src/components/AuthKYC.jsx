import React, { useState, useRef, useLayoutEffect } from 'react';
import { ShieldCheck, Store, UserSearch, ScanFace, CheckCircle2, ArrowRight, ArrowLeft, KeyRound } from 'lucide-react';
import gsap from 'gsap';

export default function AuthKYC({ onLogin }) {
  // States: ROLE_SELECT, AUTH_MODE, LOGIN, SIGNUP_FORM, KYC_SCAN, FORGOT_PASS
  const [step, setStep] = useState('ROLE_SELECT');
  const [role, setRole] = useState(null); // 'SME' or 'INVESTOR'
  const [scanStatus, setScanStatus] = useState('idle');
  const containerRef = useRef(null);
  
  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(".animate-up", { y: 15, opacity: 0 }, { y: 0, opacity: 1, duration: 0.4, stagger: 0.05, ease: "power2.out" });
    }, containerRef);
    return () => ctx.revert();
  }, [step]);

  const handleRoleSelect = (selectedRole) => {
    setRole(selectedRole);
    setStep('AUTH_MODE');
  };

  const handleLoginSubmit = (e) => {
    e.preventDefault();
    onLogin({ 
      role, 
      name: role === 'SME' ? 'Rahim Store' : 'Tariq Mahmud (Investor)',
      verified: true 
    });
  };

  const handleSignupSubmit = (e) => {
    e.preventDefault();
    setStep('KYC_SCAN');
  };

  const handleNIDUpload = () => {
    setScanStatus('scanning');
    setTimeout(() => {
      setScanStatus('success');
      setTimeout(() => {
        onLogin({ 
          role, 
          name: role === 'SME' ? 'Rahim Store' : 'Tariq Mahmud (Investor)',
          verified: true 
        });
      }, 1500);
    }, 2500);
  };

  return (
    <div ref={containerRef} className="min-h-screen w-full bg-slate-900 flex flex-col items-center justify-center p-4 selection:bg-lime-400 selection:text-slate-900">
      
      <div className="mb-8 flex items-center gap-3 animate-up">
        <div className="flex h-12 w-12 items-center justify-center rounded-full bg-lime-400 text-slate-900">
          <ShieldCheck className="h-7 w-7 stroke-[2.5]"/>
        </div>
        <span className="text-3xl font-black tracking-tighter text-white">CrediKhata</span>
      </div>

      <div className="w-full max-w-md bg-white rounded-3xl p-8 shadow-xl animate-up relative overflow-hidden">
        
        {step !== 'ROLE_SELECT' && (
          <button onClick={() => setStep(step === 'AUTH_MODE' ? 'ROLE_SELECT' : 'AUTH_MODE')} className="absolute top-6 left-6 text-slate-400 hover:text-slate-900 transition-colors">
            <ArrowLeft className="h-6 w-6"/>
          </button>
        )}

        {/* STEP 1: CHOOSE ROLE */}
        {step === 'ROLE_SELECT' && (
          <div className="space-y-4 pt-2">
            <div className="text-center mb-8">
              <h1 className="text-2xl font-black text-slate-900">Welcome</h1>
              <p className="text-sm font-bold text-slate-500 mt-1">I want to use CrediKhata as a...</p>
            </div>

            <button onClick={() => handleRoleSelect('SME')} className="w-full flex items-center p-4 rounded-3xl border-2 border-slate-100 hover:border-lime-400 hover:bg-lime-50 transition-all text-left group">
              <div className="flex h-14 w-14 items-center justify-center rounded-full bg-slate-100 text-slate-900 group-hover:bg-lime-400 transition-colors mr-4">
                <Store className="h-6 w-6 stroke-[2.5]"/>
              </div>
              <div className="flex-1">
                <p className="text-lg font-black text-slate-900">Shopkeeper (SME)</p>
                <p className="text-xs font-bold text-slate-500">Log sales & request capital</p>
              </div>
            </button>

            <button onClick={() => handleRoleSelect('INVESTOR')} className="w-full flex items-center p-4 rounded-3xl border-2 border-slate-100 hover:border-lime-400 hover:bg-lime-50 transition-all text-left group">
              <div className="flex h-14 w-14 items-center justify-center rounded-full bg-slate-100 text-slate-900 group-hover:bg-lime-400 transition-colors mr-4">
                <UserSearch className="h-6 w-6 stroke-[2.5]"/>
              </div>
              <div className="flex-1">
                <p className="text-lg font-black text-slate-900">Individual Investor</p>
                <p className="text-xs font-bold text-slate-500">Fund verified local SMEs</p>
              </div>
            </button>
          </div>
        )}

        {/* STEP 2: LOGIN OR SIGNUP */}
        {step === 'AUTH_MODE' && (
          <div className="space-y-4 pt-8 text-center animate-up">
            <h2 className="text-2xl font-black text-slate-900 mb-6">{role === 'SME' ? 'SME Portal' : 'Investor Portal'}</h2>
            <button onClick={() => setStep('LOGIN')} className="w-full rounded-full bg-lime-400 py-4 text-sm font-black text-slate-900 hover:bg-lime-500 transition-transform active:scale-95 shadow-sm">
              Log In
            </button>
            <button onClick={() => setStep('SIGNUP_FORM')} className="w-full rounded-full border-2 border-slate-200 bg-white py-4 text-sm font-black text-slate-900 hover:bg-slate-50 transition-transform active:scale-95">
              Create New Account
            </button>
          </div>
        )}

        {/* STEP 3: LOGIN FORM */}
        {step === 'LOGIN' && (
          <form onSubmit={handleLoginSubmit} className="space-y-5 pt-6 animate-up">
            <div className="text-center mb-6">
              <h2 className="text-2xl font-black text-slate-900">Log In</h2>
              <p className="text-sm font-bold text-slate-500 mt-1">Welcome back</p>
            </div>
            <div>
              <label className="block text-xs font-black text-slate-900 mb-2 uppercase tracking-wide">Email</label>
              <input type="email" required className="w-full bg-slate-50 border border-slate-200 rounded-full px-5 py-4 text-sm font-bold text-slate-900 focus:outline-none focus:border-slate-900" />
            </div>
            <div>
              <label className="block text-xs font-black text-slate-900 mb-2 uppercase tracking-wide">Password</label>
              <input type="password" required className="w-full bg-slate-50 border border-slate-200 rounded-full px-5 py-4 text-sm font-bold text-slate-900 focus:outline-none focus:border-slate-900" />
            </div>
            <div className="flex justify-end">
              <button type="button" onClick={() => setStep('FORGOT_PASS')} className="text-xs font-bold text-slate-500 hover:text-slate-900">Forgot Password?</button>
            </div>
            <button type="submit" className="w-full bg-lime-400 text-slate-900 rounded-full py-4 text-sm font-black hover:bg-lime-500 transition-transform active:scale-95 mt-2">
              Sign In
            </button>
          </form>
        )}

        {/* STEP 4: FORGOT PASSWORD */}
        {step === 'FORGOT_PASS' && (
          <div className="space-y-6 pt-6 text-center animate-up">
            <div className="flex justify-center mb-4"><KeyRound className="h-12 w-12 text-lime-500"/></div>
            <h2 className="text-2xl font-black text-slate-900">Reset Password</h2>
            <p className="text-sm font-bold text-slate-500">Enter your email to receive a secure reset link.</p>
            <input type="email" placeholder="Email Address" required className="w-full bg-slate-50 border border-slate-200 rounded-full px-5 py-4 text-sm font-bold text-slate-900 focus:outline-none focus:border-slate-900" />
            <button onClick={() => alert('Reset link sent to your email!')} className="w-full bg-slate-900 text-white rounded-full py-4 text-sm font-black hover:bg-slate-800 transition-colors">
              Send Reset Link
            </button>
          </div>
        )}

        {/* STEP 5: SIGNUP FORM */}
        {step === 'SIGNUP_FORM' && (
          <form onSubmit={handleSignupSubmit} className="space-y-4 pt-6 animate-up">
            <div className="text-center mb-6">
              <h2 className="text-2xl font-black text-slate-900">Create Account</h2>
              <p className="text-sm font-bold text-slate-500 mt-1">Step 1 of 2: Basic Details</p>
            </div>
            <div>
              <label className="block text-xs font-black text-slate-900 mb-1 uppercase tracking-wide">Full Name</label>
              <input type="text" required className="w-full bg-slate-50 border border-slate-200 rounded-full px-5 py-3 text-sm font-bold text-slate-900 focus:outline-none focus:border-slate-900" />
            </div>
            {role === 'SME' && (
              <div>
                <label className="block text-xs font-black text-slate-900 mb-1 uppercase tracking-wide">Shop / Business Name</label>
                <input type="text" required className="w-full bg-slate-50 border border-slate-200 rounded-full px-5 py-3 text-sm font-bold text-slate-900 focus:outline-none focus:border-slate-900" />
              </div>
            )}
            <div>
              <label className="block text-xs font-black text-slate-900 mb-1 uppercase tracking-wide">Email</label>
              <input type="email" required className="w-full bg-slate-50 border border-slate-200 rounded-full px-5 py-3 text-sm font-bold text-slate-900 focus:outline-none focus:border-slate-900" />
            </div>
            <div>
              <label className="block text-xs font-black text-slate-900 mb-1 uppercase tracking-wide">Password</label>
              <input type="password" required className="w-full bg-slate-50 border border-slate-200 rounded-full px-5 py-3 text-sm font-bold text-slate-900 focus:outline-none focus:border-slate-900" />
            </div>
            <button type="submit" className="w-full bg-slate-900 text-white rounded-full py-4 text-sm font-black hover:bg-slate-800 transition-colors mt-4 flex items-center justify-center gap-2">
              Next: Verify Identity <ArrowRight className="h-4 w-4"/>
            </button>
          </form>
        )}

        {/* STEP 6: KYC NID SCAN */}
        {step === 'KYC_SCAN' && (
          <div className="space-y-6 pt-6 text-center animate-up">
            <h2 className="text-xl font-black text-slate-900">Identity Verification</h2>
            <p className="text-sm font-bold text-slate-500">As a regulated platform, we require government NID verification for all {role === 'SME' ? 'shopkeepers' : 'investors'}.</p>
            
            <div className="relative mt-6 mb-6 flex flex-col items-center justify-center">
              {scanStatus === 'idle' && (
                <button onClick={handleNIDUpload} className="flex flex-col items-center justify-center w-full h-48 rounded-3xl border-2 border-dashed border-slate-300 bg-slate-50 hover:bg-slate-100 transition-colors cursor-pointer group">
                  <ScanFace className="h-10 w-10 text-slate-400 mb-3 stroke-[2] group-hover:text-lime-500 transition-colors"/>
                  <span className="text-sm font-black text-slate-700">Upload NID (Front & Back)</span>
                </button>
              )}
              {scanStatus === 'scanning' && (
                <div className="flex flex-col items-center justify-center w-full h-48 rounded-3xl border-2 border-lime-400 bg-lime-50 relative overflow-hidden">
                  <div className="absolute top-0 left-0 w-full h-1 bg-lime-400 shadow-[0_0_15px_#a3e635] animate-[bounce_1.5s_infinite]" />
                  <ScanFace className="h-10 w-10 text-lime-600 mb-3 animate-pulse stroke-[2]"/>
                  <span className="text-sm font-black text-lime-700">AI OCR Extracting Data...</span>
                </div>
              )}
              {scanStatus === 'success' && (
                <div className="flex flex-col items-center justify-center w-full h-48 rounded-3xl border-2 border-slate-900 bg-slate-900 text-white">
                  <CheckCircle2 className="h-12 w-12 text-lime-400 mb-3 stroke-[2.5]"/>
                  <span className="text-lg font-black">Identity Verified!</span>
                </div>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
