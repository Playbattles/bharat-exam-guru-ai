
import React from 'react';
import AdSenseComponent from './AdSenseComponent';

interface MarkdownContentProps {
  content: string;
  sources?: any[];
}

const MarkdownContent: React.FC<MarkdownContentProps> = ({ content, sources }) => {
  let sanitized = content
    .replace(/\*{2,}/g, '')
    .replace(/\*/g, '×')
    .replace(/\//g, '÷')
    .replace(/\^2/g, '²')
    .replace(/\^3/g, '³')
    .replace(/\^n/g, 'ⁿ');

  const lines = sanitized.split('\n');

  return (
    <div className="space-y-4 leading-relaxed text-slate-900 print:text-black font-serif px-1 sm:px-0">
      {lines.map((line, idx) => {
        let trimmed = line.trim();
        if (!trimmed) return <div key={idx} className="h-2 md:h-4" />;

        if (trimmed.includes('PRATIDARSH PRASHN PATRA') || trimmed.includes('MODEL PAPER') || trimmed.includes('प्रश्न पत्र')) {
          return (
            <div key={idx} className="text-center border-b-4 sm:border-b-8 border-double border-slate-900 pb-4 md:pb-6 mb-8 md:mb-12">
              <h1 className="text-xl sm:text-3xl md:text-5xl font-black uppercase tracking-tighter leading-tight text-indigo-950">{trimmed}</h1>
              <div className="bg-indigo-950 text-amber-400 inline-flex items-center gap-2 px-4 sm:px-8 py-1.5 sm:py-2.5 mt-2 sm:mt-5 rounded-xl font-black text-[10px] sm:text-xs uppercase tracking-[0.2em] shadow-xl border-2 border-indigo-900">
                <span className="opacity-70">Official Board Resource</span>
                <span>BHARAT EXAM GURU AI</span>
              </div>
            </div>
          );
        }

        if (trimmed.toUpperCase().startsWith('KHAND') || trimmed.toUpperCase().startsWith('SECTION')) {
          return (
            <div key={idx} className="relative py-4 md:py-6 my-8 md:my-14 text-center">
              <div className="absolute inset-0 flex items-center" aria-hidden="true">
                <div className="w-full border-t-2 border-indigo-100"></div>
              </div>
              <div className="relative flex justify-center">
                <span className="bg-white px-6 md:px-10 text-lg sm:text-2xl font-black text-indigo-950 uppercase tracking-[0.3em] border-2 border-indigo-950 rounded-2xl shadow-sm">
                  {trimmed}
                </span>
              </div>
            </div>
          );
        }

        const questionMatch = trimmed.match(/^Q\d+[\.\:]/i) || trimmed.match(/^\d+[\.\)]/);
        if (questionMatch) {
          const marksMatch = trimmed.match(/\[(.*?)\]$/);
          const questionText = marksMatch ? trimmed.replace(marksMatch[0], '') : trimmed;
          const marks = marksMatch ? marksMatch[1] : null;

          return (
            <div key={idx} className="mt-8 mb-4 flex flex-col sm:flex-row items-start gap-4">
              <div className="flex-1">
                <span className="font-black text-xl md:text-2xl text-indigo-950 mr-2 border-b-2 border-amber-400">
                  {questionText.split(' ')[0]}
                </span>
                <span className="font-bold text-lg md:text-2xl text-slate-800 leading-snug">
                  {questionText.substring(questionText.indexOf(' ') + 1)}
                </span>
              </div>
              {marks && (
                <div className="shrink-0 text-right min-w-[60px] font-black text-indigo-950 bg-amber-50 border border-indigo-100 px-2 py-1 rounded text-[10px] sm:text-xs">
                  [{marks}]
                </div>
              )}
            </div>
          );
        }

        const optionRegex = /^(\(?[a-dA-D]+\)?[\.\)])\s*/;
        if (optionRegex.test(trimmed)) {
          const match = trimmed.match(optionRegex);
          const label = match ? match[1] : '';
          const text = trimmed.replace(optionRegex, '');
          
          return (
            <div key={idx} className="ml-4 sm:ml-12 py-1.5 flex items-center gap-4 group cursor-default">
              <div className="w-8 h-8 md:w-10 md:h-10 shrink-0 flex items-center justify-center bg-slate-50 border border-slate-200 text-indigo-950 rounded-lg text-xs md:text-sm font-black transition-all group-hover:border-amber-400 group-hover:bg-amber-50">
                {label.replace(/[()]/g, '')}
              </div>
              <div className="text-md md:text-xl font-medium text-slate-700">
                {text}
              </div>
            </div>
          );
        }

        if (trimmed.includes('SOLUTIONS') || trimmed.includes('उत्तर') || trimmed.includes('ANSWERS')) {
          return (
            <div key={idx} className="flex items-center gap-4 mt-16 md:mt-28 mb-10">
              <div className="h-[2px] flex-1 bg-slate-200"></div>
              <h2 className="text-xl sm:text-3xl font-black text-indigo-950 uppercase tracking-tighter px-6 sm:px-12 bg-amber-400 py-2 sm:py-3 rounded-xl shadow-lg border-2 border-indigo-950">
                {trimmed}
              </h2>
              <div className="h-[2px] flex-1 bg-slate-200"></div>
            </div>
          );
        }

        const parts = trimmed.split(/(\*\*.*?\*\*)/);
        return (
          <p key={idx} className="text-md sm:text-xl leading-relaxed text-slate-700 font-medium pl-2 sm:pl-4 border-l-4 border-transparent">
            {parts.map((part, i) => {
              if (part.startsWith('**') && part.endsWith('**')) {
                return (
                  <span key={i} className="font-black text-indigo-950">
                    {part.slice(2, -2)}
                  </span>
                );
              }
              return part;
            })}
          </p>
        );
      })}

      {sources && sources.length > 0 && (
        <div className="mt-20 p-8 sm:p-12 bg-slate-900 text-white rounded-[2rem] print:hidden shadow-2xl relative overflow-hidden border-b-8 border-amber-400">
          <div className="absolute top-0 right-0 w-40 h-40 bg-white opacity-5 -mr-20 -mt-20 rounded-full"></div>
          <h3 className="text-lg sm:text-2xl font-black text-amber-400 mb-8 uppercase tracking-[0.2em] flex items-center gap-4">
            <span className="w-12 h-12 bg-amber-400 text-indigo-900 flex items-center justify-center rounded-2xl shadow-xl rotate-3 font-black">Ref</span>
            Expert-Verified Sources
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {sources.map((chunk: any, i: number) => {
              const uri = chunk?.web?.uri || chunk?.maps?.uri;
              const title = chunk?.web?.title || chunk?.maps?.title || "Educational Resource";
              if (!uri) return null;
              return (
                <a 
                  key={i} 
                  href={uri} 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="bg-slate-800/50 p-5 rounded-2xl border border-slate-700 hover:border-amber-400 hover:bg-slate-800 transition-all flex items-center gap-4 group"
                >
                  <div className="shrink-0 w-8 h-8 bg-slate-700 rounded-lg flex items-center justify-center text-[10px] font-black group-hover:bg-amber-400 group-hover:text-indigo-950">
                    {i + 1}
                  </div>
                  <span className="text-xs sm:text-sm font-bold truncate flex-1 group-hover:text-amber-400">{title}</span>
                </a>
              );
            })}
          </div>
          
          <div className="mt-10 pt-6 border-t border-slate-800 text-center">
             <p className="text-[9px] font-black uppercase tracking-[0.4em] text-slate-500 italic">Advanced Research Analysis • Educational Excellence</p>
          </div>
        </div>
      )}

      <AdSenseComponent />
    </div>
  );
};

export default MarkdownContent;
