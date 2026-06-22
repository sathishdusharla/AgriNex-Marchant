import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Leaf, ArrowRight, ShieldCheck, MapPin, Briefcase } from 'lucide-react';

export default function Auth({ onLogin }: { onLogin: () => void }) {
  const [step, setStep] = useState<'login' | 'otp' | 'register'>('login');
  
  return (
    <div className="flex-1 w-full relative flex flex-col bg-slate-50 overflow-y-auto">
      <div className="absolute top-0 left-0 w-full h-64 md:h-80 bg-gradient-to-b from-slate-800 to-slate-900 rounded-b-[3rem] shadow-lg pointer-events-none z-0 overflow-hidden">
        <div className="absolute -top-20 -right-20 w-64 h-64 bg-white/5 blur-[40px] rounded-full"></div>
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-32 h-32 opacity-10 flex items-center justify-center pointer-events-none">
          <img src="/agrinex_W.png" alt="AgriNex-Marchant" className="w-full h-full object-contain" />
        </div>
      </div>

      <div className="relative z-10 flex flex-col pt-16 md:pt-24 px-6 flex-1 max-w-xl mx-auto w-full">
        <div className="w-16 h-16 bg-white rounded-[1.5rem] shadow-xl flex items-center justify-center mb-6 mx-auto border border-emerald-100">
           <Briefcase className="w-8 h-8 text-emerald-600" />
        </div>
        <h1 className="text-3xl font-display font-bold text-white text-center mb-2 drop-shadow-md">
          {step === 'login' ? 'Merchant Login' : step === 'otp' ? 'Secure Verification' : 'Merchant Registration'}
        </h1>
        <p className="text-slate-300 text-center mb-10 font-medium text-sm md:text-base px-4">
          {step === 'login' ? 'Enter your mobile number to access the procurement dashboard' : step === 'otp' ? 'We sent a 6-digit code to your registered mobile number' : 'Create your business profile to start sourcing directly from farmers'}
        </p>

        <div className="bg-white p-6 md:p-10 rounded-[2rem] md:rounded-[3rem] shadow-[0_20px_40px_rgba(0,0,0,0.06)] border border-slate-100 flex-1 flex flex-col min-h-[400px]">
          <AnimatePresence mode="wait">
            {step === 'login' && (
              <motion.div key="login" initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: 20 }} className="flex flex-col flex-1">
                <label className="text-xs font-bold text-slate-500 mb-2 uppercase tracking-wide">Mobile Number</label>
                <div className="flex items-center gap-3">
                  <div className="bg-slate-50 border border-slate-200 rounded-2xl px-4 py-4 font-bold text-slate-500 shadow-inner">
                    +91
                  </div>
                  <input 
                    type="tel" 
                    placeholder="98765 43210" 
                    className="flex-1 bg-slate-50 border border-slate-200 rounded-2xl px-5 py-4 font-bold text-lg text-slate-800 outline-none focus:ring-2 focus:ring-slate-900 focus:border-slate-900 shadow-inner transition-all w-full"
                    autoFocus
                  />
                </div>
                
                <div className="mt-6 flex items-center gap-3 text-slate-700 bg-slate-50 p-4 rounded-xl border border-slate-200">
                  <ShieldCheck className="w-5 h-5 shrink-0 text-emerald-600" />
                  <p className="text-xs font-semibold leading-relaxed">Secure B2B authentication portal.</p>
                </div>

                <div className="mt-auto pt-8">
                  <button onClick={() => setStep('otp')} className="w-full bg-slate-900 border border-black hover:bg-slate-800 text-white font-bold py-4 rounded-2xl shadow-xl flex justify-center gap-2 items-center transition-all active:scale-95 text-lg">
                    Get OTP <ArrowRight className="w-5 h-5" />
                  </button>
                  <div className="mt-6 text-center text-sm font-medium text-slate-500">
                    New Buyer? <button onClick={() => setStep('register')} className="text-emerald-600 font-bold hover:underline">Register Business</button>
                  </div>
                </div>
              </motion.div>
            )}

            {step === 'otp' && (
              <motion.div key="otp" initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: 20 }} className="flex flex-col flex-1">
                <div className="flex justify-between gap-2 md:gap-3 my-6">
                  {[1,2,3,4,5,6].map((i) => (
                    <input 
                      key={i}
                      id={`otp-${i}`}
                      type="text" 
                      maxLength={1}
                      className="flex-1 w-full h-14 md:h-16 bg-slate-50 border border-slate-200 rounded-xl md:rounded-2xl text-center text-xl md:text-2xl font-display font-bold text-slate-800 focus:ring-2 focus:ring-slate-900 outline-none shadow-inner"
                      autoFocus={i === 1}
                      onChange={(e) => {
                        if (e.target.value && i < 6) {
                          document.getElementById(`otp-${i + 1}`)?.focus();
                        }
                      }}
                      onKeyDown={(e) => {
                        if (e.key === 'Backspace' && !e.currentTarget.value && i > 1) {
                          document.getElementById(`otp-${i - 1}`)?.focus();
                        }
                      }}
                    />
                  ))}
                </div>
                
                <p className="text-center text-sm font-bold text-slate-500 mb-auto mt-4">
                  Resend OTP in <span className="text-emerald-600">00:30</span>
                </p>

                <div className="mt-auto pt-8">
                  <button onClick={onLogin} className="w-full bg-slate-900 text-white font-bold py-4 rounded-2xl shadow-xl flex justify-center items-center transition-all active:scale-95 text-lg">
                    Verify & Access Dashboard
                  </button>
                  <button onClick={() => setStep('login')} className="w-full mt-4 text-slate-500 font-bold py-3">Cancel</button>
                </div>
              </motion.div>
            )}

            {step === 'register' && (
               <motion.div key="register" initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: 20 }} className="flex flex-col flex-1 pb-4">
                 <div className="space-y-4 overflow-y-auto no-scrollbar mask-fade pr-2 pb-6">
                   
                   <div>
                     <label className="text-xs font-bold text-slate-500 uppercase tracking-wide ml-1 mb-1.5 block">Full Name</label>
                     <input type="text" placeholder="John Doe" className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3.5 font-bold text-slate-800 outline-none focus:ring-2 focus:ring-slate-900 transition-all shadow-inner text-sm" />
                   </div>

                   <div>
                     <label className="text-xs font-bold text-slate-500 uppercase tracking-wide ml-1 mb-1.5 block">Business/Company Name</label>
                     <input type="text" placeholder="AgriCorp Logistics" className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3.5 font-bold text-slate-800 outline-none focus:ring-2 focus:ring-slate-900 transition-all shadow-inner text-sm" />
                   </div>
                   
                   <div className="grid grid-cols-2 gap-3">
                     <div>
                       <label className="text-xs font-bold text-slate-500 uppercase tracking-wide ml-1 mb-1.5 block">Mobile Number</label>
                       <input type="tel" placeholder="+91" className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3.5 font-bold text-slate-800 outline-none focus:ring-2 focus:ring-slate-900 transition-all shadow-inner text-sm" />
                     </div>
                     <div>
                       <label className="text-xs font-bold text-slate-500 uppercase tracking-wide ml-1 mb-1.5 block">GST Number</label>
                       <input type="text" placeholder="XX AAAAA 0000 A 1 Z 5" className="w-full uppercase bg-slate-50 border border-slate-200 rounded-xl px-4 py-3.5 font-bold text-slate-800 outline-none focus:ring-2 focus:ring-slate-900 transition-all shadow-inner text-sm" />
                     </div>
                   </div>

                   <div>
                     <label className="text-xs font-bold text-slate-500 uppercase tracking-wide ml-1 mb-1.5 block">Email Address (Optional)</label>
                     <input type="email" placeholder="john@company.com" className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3.5 font-bold text-slate-800 outline-none focus:ring-2 focus:ring-slate-900 transition-all shadow-inner text-sm" />
                   </div>

                   <div className="grid grid-cols-2 gap-3">
                     <div>
                       <label className="text-xs font-bold text-slate-500 uppercase tracking-wide ml-1 mb-1.5 block">Business Type</label>
                       <select className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3.5 font-bold text-slate-800 outline-none focus:ring-2 focus:ring-slate-900 appearance-none shadow-inner text-sm">
                         <option>Wholesaler</option>
                         <option>Retailer</option>
                         <option>Food Processor</option>
                         <option>Exporter</option>
                         <option>Agent/Broker</option>
                       </select>
                     </div>
                     <div>
                       <label className="text-xs font-bold text-slate-500 uppercase tracking-wide ml-1 mb-1.5 block">Primary Location</label>
                       <input type="text" placeholder="City, State" className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3.5 font-bold text-slate-800 outline-none focus:ring-2 focus:ring-slate-900 shadow-inner text-sm" />
                     </div>
                   </div>

                   <div>
                       <label className="text-xs font-bold text-slate-500 uppercase tracking-wide ml-1 mb-1.5 block">Procurement Categories</label>
                       <input type="text" placeholder="e.g. Grains, Fruits, Spices" className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3.5 font-bold text-slate-800 outline-none focus:ring-2 focus:ring-slate-900 shadow-inner text-sm" />
                   </div>

                 </div>

                 <div className="mt-auto pt-4 border-t border-slate-100 bg-white">
                   <button onClick={() => setStep('otp')} className="w-full bg-emerald-600 hover:bg-emerald-700 text-white font-bold py-4 rounded-2xl shadow-[0_10px_20px_rgba(16,185,129,0.3)] flex justify-center items-center transition-all active:scale-95 text-lg">
                     Submit Details
                   </button>
                   <button onClick={() => setStep('login')} className="w-full mt-3 text-slate-500 font-bold py-2 text-sm hover:underline">Already a registered buyer?</button>
                 </div>
               </motion.div>
            )}

          </AnimatePresence>
        </div>
        
        <p className="text-center text-[10px] uppercase tracking-widest font-bold text-slate-400 my-6">
          System encrypted • Partner Network
        </p>
      </div>
    </div>
  );
}
