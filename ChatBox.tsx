
import React, { useState, useRef, useEffect } from 'react';

interface Message {
  role: 'user' | 'model';
  text: string;
}

interface ChatBoxProps {
  messages: Message[];
  onSendMessage: (msg: string) => void;
  isSending: boolean;
  compact?: boolean;
}

const ChatBox: React.FC<ChatBoxProps> = ({ messages, onSendMessage, isSending, compact = false }) => {
  const [input, setInput] = useState('');
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    scrollRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isSending]);

  const handleSend = () => {
    if (!input.trim() || isSending) return;
    onSendMessage(input);
    setInput('');
  };

  return (
    <div className={`${compact ? 'h-full flex flex-col' : 'mt-12 border-t-4 border-indigo-100 pt-12'}`}>
      {!compact && (
        <div className="flex items-center gap-3 mb-6 px-4">
          <div className="w-10 h-10 bg-amber-400 rounded-full flex items-center justify-center font-black text-indigo-900 shadow-lg">?</div>
          <h3 className="text-2xl font-black text-indigo-900 uppercase tracking-tighter">Guru Doubt Buster</h3>
        </div>
      )}
      
      <div className={`${compact ? 'flex-1 p-6 sm:p-10' : 'h-[600px] border-2 shadow-inner m-4 p-4'} bg-slate-50 overflow-y-auto flex flex-col gap-6 scrollbar-thin scrollbar-thumb-indigo-200`}>
        {messages.length === 0 && (
          <div className="h-full flex flex-col items-center justify-center text-center p-6 opacity-30">
             <div className="w-24 h-24 bg-slate-200 rounded-full flex items-center justify-center mb-6">
               <svg xmlns="http://www.w3.org/2000/svg" className="h-12 w-12 text-indigo-950" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                 <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
               </svg>
             </div>
            <p className="font-black text-xl uppercase tracking-[0.2em] text-indigo-950">Intelligent Guru Workspace</p>
            <p className="text-sm font-bold mt-2 uppercase tracking-widest">Type any doubt from your board exams below</p>
          </div>
        )}
        
        {messages.map((msg, i) => (
          <div key={i} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'} animate-in fade-in slide-in-from-bottom-2`}>
            <div className={`max-w-[85%] p-5 md:p-7 rounded-[2rem] text-sm md:text-lg font-bold shadow-xl border ${
              msg.role === 'user' 
                ? 'bg-indigo-950 text-white rounded-tr-none border-indigo-900' 
                : 'bg-white text-slate-800 border-slate-100 rounded-tl-none'
            }`}>
              <div className="flex items-center gap-2 mb-2 opacity-50 text-[10px] uppercase tracking-widest font-black">
                {msg.role === 'user' ? 'Student Doubt' : 'Guru AI Response'}
              </div>
              <p className="whitespace-pre-wrap leading-relaxed">{msg.text}</p>
            </div>
          </div>
        ))}
        
        {isSending && (
          <div className="flex justify-start">
            <div className="bg-white border-2 border-slate-100 p-6 rounded-[2rem] rounded-tl-none shadow-xl flex items-center gap-4">
              <div className="flex gap-2">
                <div className="w-3 h-3 bg-amber-400 rounded-full animate-bounce"></div>
                <div className="w-3 h-3 bg-amber-400 rounded-full animate-bounce [animation-delay:-0.15s]"></div>
                <div className="w-3 h-3 bg-amber-400 rounded-full animate-bounce [animation-delay:-0.3s]"></div>
              </div>
              <span className="text-xs text-indigo-950 font-black uppercase tracking-widest">Guru is researching your solution...</span>
            </div>
          </div>
        )}
        <div ref={scrollRef} />
      </div>

      <div className="p-6 md:p-10 border-t border-slate-100 bg-white">
        <div className="max-w-4xl mx-auto flex gap-4">
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && handleSend()}
            placeholder="Type your exam doubt or ask for a detailed explanation..."
            className="flex-1 py-5 px-8 bg-slate-50 border-2 border-slate-100 rounded-2xl focus:ring-4 focus:ring-amber-100 focus:border-indigo-950 outline-none transition-all font-bold text-lg text-slate-800 placeholder:text-slate-300"
          />
          <button
            onClick={handleSend}
            disabled={isSending || !input.trim()}
            className="bg-indigo-950 text-white p-5 rounded-2xl hover:bg-slate-900 disabled:opacity-50 shadow-2xl transition-all active:scale-90 group border-b-4 border-indigo-800"
          >
            <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" />
            </svg>
          </button>
        </div>
        <p className="text-center text-[9px] text-slate-400 mt-6 font-black uppercase tracking-[0.4em]">
          Verified Academic Research Core • Global Education Standards
        </p>
      </div>
    </div>
  );
};

export default ChatBox;
