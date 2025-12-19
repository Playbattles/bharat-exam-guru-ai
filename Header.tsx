
import React from 'react';

interface HeaderProps {
  onOpenChat: () => void;
}

const Header: React.FC<HeaderProps> = ({ onOpenChat }) => {
  return (
    <header className="bg-indigo-950/95 backdrop-blur-md text-white py-4 px-4 shadow-2xl border-b-2 border-amber-400/30 sticky top-0 z-50">
      <div className="max-w-5xl mx-auto flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 md:w-12 md:h-12 bg-gradient-to-br from-amber-400 to-amber-600 rounded-xl flex items-center justify-center shadow-lg transform rotate-3 border-2 border-white/20">
            <span className="text-indigo-950 text-xl md:text-2xl font-black -rotate-3">G</span>
          </div>
          <div className="flex flex-col">
            <h1 className="text-lg md:text-xl font-black tracking-tight leading-none">BHARAT EXAM GURU</h1>
            <span className="text-[10px] text-amber-400 font-bold uppercase tracking-widest mt-0.5">
              Innovated by Santosh Rajak
            </span>
          </div>
        </div>
        
        <button 
          onClick={onOpenChat}
          className="bg-amber-400 hover:bg-white text-indigo-950 px-4 md:px-6 py-2 rounded-xl font-black flex items-center gap-2 transition-all shadow-lg active:scale-95 text-[10px] md:text-xs tracking-widest uppercase border border-amber-500"
        >
          <span className="w-2 h-2 bg-indigo-950 rounded-full animate-pulse"></span>
          AI WORKSPACE
        </button>
      </div>
    </header>
  );
};

export default Header;
