
import React, { useState, useRef, useEffect } from 'react';
import Header from './components/Header';
import ExamForm from './components/ExamForm';
import MarkdownContent from './components/MarkdownContent';
import ChatBox from './components/ChatBox';
import AdSenseComponent from './components/AdSenseComponent';
import { ExamParams, QuestionType } from './types';
import { createExamChat } from './services/geminiService';
import { Chat, GenerateContentResponse } from '@google/genai';

const useSecurityShield = () => {
  useEffect(() => {
    const handleContextMenu = (e: MouseEvent) => e.preventDefault();
    document.addEventListener('contextmenu', handleContextMenu);
    const handleKeyDown = (e: KeyboardEvent) => {
      const isMac = navigator.platform.toUpperCase().indexOf('MAC') >= 0;
      const cmdOrCtrl = isMac ? e.metaKey : e.ctrlKey;
      if (
        e.key === 'F12' ||
        (cmdOrCtrl && e.shiftKey && (e.key === 'I' || e.key === 'J' || e.key === 'C' || e.key === 'M')) ||
        (cmdOrCtrl && (e.key === 'u' || e.key === 'U' || e.key === 's' || e.key === 'S'))
      ) {
        e.preventDefault();
        return false;
      }
    };
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('contextmenu', handleContextMenu);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, []);
};

interface Message {
  role: 'user' | 'model';
  text: string;
  sources?: any[];
}

type ViewMode = 'home' | 'chat';

const App: React.FC = () => {
  useSecurityShield(); 
  
  const [view, setView] = useState<ViewMode>('home');
  const [loading, setLoading] = useState(false);
  const [chatSession, setChatSession] = useState<Chat | null>(null);
  const [messages, setMessages] = useState<Message[]>([]);
  const [error, setError] = useState<string | null>(null);
  const [isSendingChat, setIsSendingChat] = useState(false);
  const resultRef = useRef<HTMLDivElement>(null);

  const handleInitialGenerate = async (params: ExamParams) => {
    setLoading(true);
    setError(null);
    setMessages([]); 
    
    try {
      const chat = createExamChat();
      setChatSession(chat);
      
      let prompt = `STRICT BOARD RESEARCH (2025-26):
      Board: ${params.board} | Class ${params.classLevel} | Subject: ${params.subject} | Language: ${params.language}
      Generate ${params.questionType === QuestionType.MODEL_PAPER ? 'Full Model Paper' : params.questionType}.
      Use SIMPLE Q1., Q2. numbering. NO ANSWERS if Model Paper.`;
      
      const response: GenerateContentResponse = await chat.sendMessage({ message: prompt });
      const text = response.text || "No content generated.";
      const sources = response.candidates?.[0]?.groundingMetadata?.groundingChunks || [];
      
      setMessages([{ role: 'model', text, sources }]);
      
      setTimeout(() => {
        resultRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }, 100);
    } catch (err: any) {
      setError(err.message || "Failed to generate content.");
    } finally {
      setLoading(false);
    }
  };

  const handleChatInput = async (userInput: string) => {
    let session = chatSession;
    if (!session) {
      session = createExamChat();
      setChatSession(session);
    }
    
    const newUserMsg: Message = { role: 'user', text: userInput };
    setMessages(prev => [...prev, newUserMsg]);
    setIsSendingChat(true);
    
    try {
      const response: GenerateContentResponse = await session.sendMessage({ message: userInput });
      const sources = response.candidates?.[0]?.groundingMetadata?.groundingChunks || [];
      const botMsg: Message = { role: 'model', text: response.text || "I am Guru AI. How can I help with your board studies?", sources };
      setMessages(prev => [...prev, botMsg]);
    } catch (err: any) {
      setError("Chat error: " + err.message);
    } finally {
      setIsSendingChat(false);
    }
  };

  const initialMsg = messages.length > 0 ? messages[0] : null;

  if (view === 'chat') {
    return (
      <div className="min-h-screen bg-slate-50 flex flex-col font-sans overflow-hidden">
        <header className="bg-indigo-950 text-white p-4 flex items-center justify-between border-b-2 border-amber-400 sticky top-0 z-50">
           <div className="flex items-center gap-3">
              <button 
                onClick={() => setView('home')}
                className="bg-indigo-900/50 hover:bg-indigo-800 p-2 rounded-lg transition-all"
              >
                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
                </svg>
              </button>
              <h1 className="text-sm font-black tracking-widest uppercase">GURU WORKSPACE</h1>
           </div>
           <div className="flex items-center gap-2">
              <span className="hidden sm:block text-[10px] font-black uppercase text-indigo-300">Encrypted Session</span>
              <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
           </div>
        </header>

        <main className="flex-1 flex flex-col max-w-4xl mx-auto w-full relative">
           <ChatBox 
             messages={messages} 
             onSendMessage={handleChatInput} 
             isSending={isSendingChat}
             compact={true}
           />
           <div className="px-4">
             <AdSenseComponent />
           </div>
        </main>
      </div>
    );
  }

  return (
    <div className="min-h-screen flex flex-col bg-slate-100 font-sans selection:bg-amber-100 selection:text-indigo-950">
      <Header onOpenChat={() => setView('chat')} />

      <main className="flex-grow max-w-4xl mx-auto w-full px-4 pt-6 pb-20">
        <section className="mb-8 text-center print:hidden">
          <h2 className="text-3xl md:text-5xl font-black text-indigo-950 mb-2 tracking-tight">
            Board Preparation AI
          </h2>
          <p className="text-slate-500 text-xs md:text-sm font-bold uppercase tracking-widest">
            Expert Analysis • Real-time Data • Simplified Learning
          </p>
        </section>

        <div className="print:hidden">
          <ExamForm onSubmit={handleInitialGenerate} isLoading={loading} />
          <AdSenseComponent />
        </div>

        {error && (
          <div className="mt-6 p-4 bg-red-50 border-l-4 border-red-500 text-red-700 rounded-xl flex items-center gap-4 animate-in fade-in duration-300">
            <span className="text-xl">⚠️</span>
            <p className="text-xs font-bold uppercase">{error}</p>
          </div>
        )}

        <div ref={resultRef} className="mt-8">
          {initialMsg && !loading && (
            <div className="bg-white rounded-[2rem] shadow-2xl border border-slate-100 overflow-hidden print:border-0">
              <div className="bg-indigo-950 px-6 py-8 md:py-12 flex flex-col md:flex-row items-center justify-between gap-6 print:hidden border-b-4 border-amber-400">
                <div className="text-center md:text-left">
                  <span className="text-amber-400 font-black text-[10px] tracking-[0.4em] uppercase">Academic Insight</span>
                  <h3 className="text-white font-black text-xl md:text-3xl uppercase tracking-tight">Master Study Guide</h3>
                </div>
                <button 
                  onClick={() => window.print()}
                  className="bg-amber-400 text-indigo-950 font-black py-3 px-8 rounded-xl flex items-center gap-3 transition-all active:scale-95 shadow-lg border border-amber-500"
                >
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M17 17h2a2 2 0 002-2v-4a2 2 0 00-2-2H5a2 2 0 00-2 2v4a2 2 0 002 2h2m2 4h6a2 2 0 002-2v-4a2 2 0 00-2-2H9a2 2 0 00-2 2v4a2 2 0 002 2zm8-12V5a2 2 0 00-2-2H9a2 2 0 00-2 2v4h10z" />
                  </svg>
                  DOWNLOAD PDF
                </button>
              </div>
              <div className="p-6 md:p-12 allow-select">
                <MarkdownContent content={initialMsg.text} sources={initialMsg.sources} />
              </div>
            </div>
          )}
        </div>

        {loading && (
          <div className="mt-8 flex flex-col items-center justify-center p-12 bg-white rounded-[2rem] border-2 border-slate-50 shadow-inner">
            <div className="w-16 h-16 border-4 border-slate-100 border-t-indigo-950 rounded-full animate-spin"></div>
            <div className="mt-6 text-center">
              <h3 className="text-indigo-950 font-black text-lg uppercase tracking-widest">Drafting Solutions</h3>
              <p className="text-slate-400 text-[10px] font-bold uppercase tracking-[0.3em] mt-1">Accessing 2025 Board Data...</p>
            </div>
          </div>
        )}
      </main>

      <footer className="mt-auto py-12 bg-indigo-950 text-white print:hidden">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <div className="text-amber-400 font-black text-2xl md:text-4xl tracking-widest uppercase mb-2">
            SANTOSH RAJAK
          </div>
          <div className="text-white/60 font-bold text-[10px] uppercase tracking-[0.5em] mb-8">
            Innovations • Elite Education Core
          </div>
          <p className="text-indigo-200/50 text-xs font-medium max-w-md mx-auto mb-8">
            Empowering students across Bharat with intelligent research-backed study materials.
          </p>
          <div className="pt-8 border-t border-white/5">
             <p className="text-[10px] font-black text-indigo-400 tracking-widest uppercase">
               &copy; {new Date().getFullYear()} SANTOSH RAJAK INNOVATIONS. ALL RIGHTS RESERVED. 🇮🇳
             </p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default App;
