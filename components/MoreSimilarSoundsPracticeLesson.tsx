import React from 'react';
import { MORE_SIMILAR_SOUNDS_PRACTICE_DATA } from '../constants';

interface MoreSimilarSoundsPracticeLessonProps {
  onCompleteLesson: () => void;
  onBack: () => void;
  isLastLesson: boolean;
}

export const MoreSimilarSoundsPracticeLesson: React.FC<MoreSimilarSoundsPracticeLessonProps> = ({ onCompleteLesson, onBack, isLastLesson }) => {
  const { title, arabicTitle, mainIcon, intro, pairs } = MORE_SIMILAR_SOUNDS_PRACTICE_DATA;

  return (
    <article className="bg-white rounded-2xl shadow-lg p-6 sm:p-8 animate-fade-in">
      <button 
          onClick={onBack} 
          className="inline-flex items-center gap-2 text-slate-600 hover:text-blue-600 font-bold transition-colors mb-6" 
          aria-label="Back to Levels"
      >
        <i className="fas fa-arrow-left"></i>
        <span>Back to Levels</span>
      </button>

      <div className="text-center mb-8">
        <div className="flex items-center justify-center gap-3 mb-4">
            <div className="w-16 h-16 bg-cyan-500 rounded-full flex items-center justify-center">
                <p className="text-3xl">{mainIcon}</p>
            </div>
            <div>
              <h1 className="text-4xl sm:text-5xl font-extrabold text-slate-800">{title}</h1>
              <p className="font-amiri text-2xl text-slate-400">{arabicTitle}</p>
            </div>
        </div>
        <p className="text-slate-500 text-lg">Lesson 3</p>
        <p className="text-slate-600 my-6 max-w-lg mx-auto border-b pb-6">{intro}</p>
      </div>

      <div dir="rtl" className="space-y-4">
        <div className="hidden sm:grid grid-cols-3 gap-4 text-center px-4 font-sans font-bold text-slate-600">
            <p>Fathah (a)</p>
            <p>Kasrah (e)</p>
            <p>Dammah (u)</p>
        </div>
        {pairs.map((pair, index) => (
          <div key={index} className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-center bg-slate-50/50 p-4 rounded-2xl border border-slate-200">
            {/* Fathah Card */}
            <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-sm flex items-center justify-center min-h-[100px]">
              <p className="font-amiri text-5xl text-slate-800 tracking-widest">{pair.fathah}</p>
            </div>
            {/* Kasrah Card */}
            <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-sm flex items-center justify-center min-h-[100px]">
              <p className="font-amiri text-5xl text-slate-800 tracking-widest">{pair.kasrah}</p>
            </div>
            {/* Dammah Card */}
            <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-sm flex items-center justify-center min-h-[100px]">
              <p className="font-amiri text-5xl text-slate-800 tracking-widest">{pair.dammah}</p>
            </div>
          </div>
        ))}
      </div>

      <div className="mt-12 text-center border-t border-slate-200 pt-8">
        <button 
            onClick={onCompleteLesson}
            className="bg-green-600 text-white font-bold py-3 px-8 rounded-xl hover:bg-green-700 transition-transform transform hover:scale-105 shadow-lg text-lg"
        >
            {isLastLesson ? 'Complete Level' : 'Next Lesson'}
        </button>
      </div>
    </article>
  );
};