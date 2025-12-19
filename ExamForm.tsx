
import React, { useState, useEffect } from 'react';
import { ClassType, BoardType, QuestionType, ExamParams, LanguageType } from '../types';
import { SUBJECTS_MAP, BOARDS, QUESTION_TYPES, LANGUAGES } from '../constants';

interface ExamFormProps {
  onSubmit: (params: ExamParams) => void;
  isLoading: boolean;
}

const ExamForm: React.FC<ExamFormProps> = ({ onSubmit, isLoading }) => {
  const [classLevel, setClassLevel] = useState<ClassType>(ClassType.CLASS_10);
  const [board, setBoard] = useState<BoardType>(BoardType.CBSE);
  const [subject, setSubject] = useState<string>('');
  const [questionType, setQuestionType] = useState<QuestionType>(QuestionType.SHORT);
  const [language, setLanguage] = useState<LanguageType>(LanguageType.ENGLISH);

  const numericalSubjects = ['Science', 'Mathematics', 'Physics', 'Chemistry', 'Accountancy', 'Economics'];

  const getSubjects = () => {
    const boardKey = SUBJECTS_MAP[board] ? board : 'DEFAULT';
    return SUBJECTS_MAP[boardKey][classLevel];
  };

  const currentSubjects = getSubjects();

  useEffect(() => {
    const subs = getSubjects();
    if (subs && subs.length > 0) {
      setSubject(subs[0]);
    }
  }, [board, classLevel]);

  const availableQuestionTypes = QUESTION_TYPES.filter(q => {
    if (q === QuestionType.NUMERICAL) {
      return numericalSubjects.includes(subject);
    }
    return true;
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit({ classLevel, board, subject, questionType, language });
  };

  return (
    <form onSubmit={handleSubmit} className="bg-white rounded-[2rem] shadow-xl border border-slate-100 overflow-hidden animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div className="p-6 md:p-8 space-y-6">
        <div className="space-y-4">
          <label className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] block">Your Academic Level</label>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
            {[ClassType.CLASS_9, ClassType.CLASS_10, ClassType.CLASS_11, ClassType.CLASS_12].map((c) => (
              <button
                key={c}
                type="button"
                onClick={() => setClassLevel(c)}
                className={`py-3 rounded-xl font-bold transition-all text-sm border-2 ${
                  classLevel === c 
                    ? 'bg-indigo-950 text-white border-indigo-950 shadow-md scale-[1.02]' 
                    : 'bg-slate-50 text-slate-400 border-slate-100 hover:border-indigo-200'
                }`}
              >
                CLASS {c}th
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="space-y-2">
            <label className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] block">Education Board</label>
            <select 
              value={board} 
              onChange={(e) => setBoard(e.target.value as BoardType)}
              className="w-full p-4 bg-slate-50 border border-slate-100 rounded-xl focus:ring-2 focus:ring-indigo-500 outline-none font-bold text-slate-700"
            >
              {BOARDS.sort().map(b => <option key={b} value={b}>{b}</option>)}
            </select>
          </div>
          <div className="space-y-2">
            <label className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] block">Preferred Language</label>
            <select 
              value={language} 
              onChange={(e) => setLanguage(e.target.value as LanguageType)}
              className="w-full p-4 bg-slate-50 border border-slate-100 rounded-xl focus:ring-2 focus:ring-indigo-500 outline-none font-bold text-slate-700"
            >
              {LANGUAGES.map(l => <option key={l} value={l}>{l}</option>)}
            </select>
          </div>
        </div>

        <div className="space-y-2">
          <label className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] block">Verified Subject Mapping</label>
          <div className="flex flex-wrap gap-2">
            {currentSubjects.map((s) => (
              <button
                key={s}
                type="button"
                onClick={() => setSubject(s)}
                className={`px-4 py-2 rounded-lg border text-xs font-bold transition-all ${
                  subject === s
                    ? 'bg-amber-400 border-amber-500 text-indigo-950 shadow-sm'
                    : 'bg-white border-slate-100 text-slate-500 hover:bg-slate-50'
                }`}
              >
                {s}
              </button>
            ))}
          </div>
        </div>

        <div className="space-y-2">
          <label className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] block">Study Content Type</label>
          <select 
            value={questionType} 
            onChange={(e) => setQuestionType(e.target.value as QuestionType)}
            className="w-full p-4 bg-slate-50 border border-slate-100 rounded-xl focus:ring-2 focus:ring-indigo-500 outline-none font-bold text-slate-700"
          >
            {availableQuestionTypes.map(q => <option key={q} value={q}>{q}</option>)}
          </select>
        </div>
      </div>

      <div className="p-4 bg-slate-50 border-t border-slate-100">
        <button
          type="submit"
          disabled={isLoading}
          className={`w-full py-4 rounded-2xl font-black text-lg transition-all flex items-center justify-center gap-3 ${
            isLoading 
              ? 'bg-slate-300 text-slate-500 cursor-not-allowed' 
              : 'bg-indigo-950 text-white hover:bg-indigo-900 active:scale-[0.98] shadow-lg shadow-indigo-200'
          }`}
        >
          {isLoading ? (
            <>
              <div className="w-5 h-5 border-2 border-white/20 border-t-white rounded-full animate-spin"></div>
              Analyzing Board Trends...
            </>
          ) : (
            <>
              <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-amber-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M13 10V3L4 14h7v7l9-11h-7z" />
              </svg>
              GENERATE STUDY GUIDE
            </>
          )}
        </button>
      </div>
    </form>
  );
};

export default ExamForm;
