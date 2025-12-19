
import React, { useEffect, useRef } from 'react';

const AdSenseComponent: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!containerRef.current) return;

    const existingScript = document.querySelector('script[src*="effectivegatecpm.com"]');
    if (existingScript) {
      existingScript.remove();
    }

    const script = document.createElement('script');
    script.src = 'https://pl27342551.effectivegatecpm.com/d954db0fe7c55000f5fd621f41cd0d55/invoke.js';
    script.async = true;
    script.setAttribute('data-cfasync', 'false');
    
    containerRef.current.after(script);
  }, []);

  return (
    <div className="my-8 print:hidden flex flex-col items-center w-full animate-in fade-in duration-700">
      <div className="flex items-center gap-3 mb-4 opacity-30">
        <div className="h-[1px] w-8 bg-slate-300"></div>
        <span className="text-[9px] text-slate-500 font-black uppercase tracking-[0.4em]">Official Partner Content</span>
        <div className="h-[1px] w-8 bg-slate-300"></div>
      </div>
      
      <div 
        id="container-d954db0fe7c55000f5fd621f41cd0d55" 
        ref={containerRef}
        className="w-full max-w-xl min-h-[60px] flex justify-center items-center bg-slate-50 rounded-2xl border border-dashed border-slate-200"
      >
        {/* Ad injection point */}
      </div>
      
      <p className="mt-3 text-[7px] text-slate-300 font-bold uppercase tracking-widest italic text-center">
        Supporting free board preparation for every student
      </p>
    </div>
  );
};

export default AdSenseComponent;
