import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Leaf, ArrowRight, Bot, Zap, Landmark, LeafyGreen } from 'lucide-react';

const slides = [
  {
    title: "Direct Access to Farmers",
    description: "Connect directly with verified farmers across regions without unnecessary intermediaries.",
    icon: <LeafyGreen className="w-20 h-20 text-emerald-500 drop-shadow-md" />,
    bgImage: "https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&q=80&w=800"
  },
  {
    title: "Verified Crop Quality",
    description: "Every transaction is supported by expert field-agent quality verification.",
    icon: <Bot className="w-20 h-20 text-amber-500 drop-shadow-md" />,
    bgImage: "https://images.unsplash.com/photo-1598170845058-32b9d6a5da37?auto=format&fit=crop&q=80&w=800"
  },
  {
    title: "Secure Transactions",
    description: "Experience transparent payments and a fraud-free procurement process.",
    icon: <Landmark className="w-20 h-20 text-indigo-500 drop-shadow-md" />,
    bgImage: "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?auto=format&fit=crop&q=80&w=800"
  },
  {
    title: "Efficient Procurement",
    description: "Source crops quickly from multiple farmers to fulfill your exact demand.",
    icon: <Zap className="w-20 h-20 text-rose-500 drop-shadow-md" />,
    bgImage: "https://images.unsplash.com/photo-1495107334309-fcf20504a5ab?auto=format&fit=crop&q=80&w=800"
  }
];

export default function Onboarding({ onComplete }: { onComplete: () => void }) {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [language, setLanguage] = useState<'EN' | 'TE' | 'HI'>('EN');

  const nextSlide = () => {
    if (currentSlide === slides.length - 1) {
      onComplete();
    } else {
      setCurrentSlide((prev) => prev + 1);
    }
  };

  return (
    <div className="flex-1 w-full bg-slate-900 relative flex flex-col text-white">
      {/* Background Image transition */}
      <div className="absolute inset-0 z-0">
         <AnimatePresence mode="wait">
           <motion.img 
             key={currentSlide}
             src={slides[currentSlide].bgImage}
             initial={{ opacity: 0, scale: 1.1 }}
             animate={{ opacity: 0.6, scale: 1 }}
             exit={{ opacity: 0 }}
             transition={{ duration: 0.8 }}
             className="w-full h-2/3 object-cover mix-blend-overlay"
           />
         </AnimatePresence>
         <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-slate-900/80 to-transparent"></div>
      </div>
      
      {/* Header Overlay */}
      <div className="absolute top-0 left-0 w-full p-6 flex justify-between items-center z-20">
         <div className="flex items-center gap-3">
           <img src="/agrinex_W.png" alt="AgriNex-Marchant" className="h-8 w-auto" />
         </div>
         
         <div className="bg-white/10 backdrop-blur-md rounded-full px-1 border border-white/20 flex text-xs font-bold font-display overflow-hidden">
           {['EN', 'TE', 'HI'].map((lang) => (
             <button 
               key={lang} 
               onClick={() => setLanguage(lang as any)}
               className={`px-3 py-1.5 rounded-full transition-colors ${language === lang ? 'bg-white text-slate-900' : 'text-white/60 hover:text-white'}`}
             >
               {lang}
             </button>
           ))}
         </div>
      </div>

      <div className="flex-1"></div>

      {/* Content Bottom Sheet Area */}
      <div className="relative z-20 p-8 md:p-12 pb-12 md:pb-20 flex flex-col w-full max-w-2xl mx-auto">
        <AnimatePresence mode="wait">
          <motion.div
            key={currentSlide}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.4 }}
            className="flex flex-col items-center text-center px-4 md:px-12"
          >
            <div className="mb-8 md:mb-12 p-6 md:p-8 bg-white/5 border border-white/10 rounded-[2.5rem] backdrop-blur-xl shadow-2xl inline-block shadow-[0_0_40px_rgba(255,255,255,0.05)]">
              {slides[currentSlide].icon}
            </div>
            <h2 className="text-3xl md:text-4xl font-bold font-display mb-4 md:mb-6 text-white drop-shadow-md">
              {slides[currentSlide].title}
            </h2>
            <p className="text-slate-300 font-medium text-base md:text-xl leading-relaxed max-w-sm md:max-w-md mb-10 md:mb-16">
              {slides[currentSlide].description}
            </p>
          </motion.div>
        </AnimatePresence>

        {/* Dots */}
        <div className="flex justify-center gap-2.5 mb-10">
          {slides.map((_, i) => (
            <div 
              key={i} 
              className={`h-1.5 rounded-full transition-all duration-300 ${i === currentSlide ? 'w-8 bg-emerald-500' : 'w-2 bg-white/20'}`}
            ></div>
          ))}
        </div>

        {/* Actions */}
        <div className="flex gap-4">
           {currentSlide < slides.length - 1 && (
             <button 
               onClick={onComplete}
               className="px-6 py-4 rounded-2xl font-bold text-slate-300 bg-white/5 border border-white/10 hover:bg-white/10 transition-colors"
             >
               Skip
             </button>
           )}
           <button 
             onClick={nextSlide}
             className="flex-1 bg-gradient-to-r from-emerald-500 to-green-600 text-white py-4 rounded-2xl font-bold shadow-[0_10px_30px_rgba(16,185,129,0.3)] flex items-center justify-center gap-2 hover:opacity-90 active:scale-95 transition-all text-lg"
           >
             {currentSlide === slides.length - 1 ? 'Get Started' : 'Next'} 
             {currentSlide === slides.length - 1 ? <Leaf className="w-5 h-5" /> : <ArrowRight className="w-5 h-5" />}
           </button>
        </div>
      </div>
    </div>
  );
}
