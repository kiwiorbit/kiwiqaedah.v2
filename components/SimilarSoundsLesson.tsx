import React from 'react';
import { SIMILAR_SOUNDS_LESSON_DATA } from '../constants';

interface SimilarSoundsLessonProps {
  onCompleteLesson: () => void;
  onBack: () => void;
  isLastLesson: boolean;
}

export const SimilarSoundsLesson: React.FC<SimilarSoundsLessonProps> = ({ onCompleteLesson, onBack, isLastLesson }) => {
  const { title, mainIcon, intro, letterGroups } = SIMILAR_SOUNDS_LESSON_DATA;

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
            <div className="w-16 h-16 bg-cyan-500 rounded-full flex items-center justify-center border-4 border-white shadow-md">
                <p className="font-amiri text-4xl font-bold text-white pt-1">{mainIcon}</p>
            </div>
            <div>
                <h1 className="text-4xl sm:text-5xl font-extrabold text-slate-800">{title}</h1>
            </div>
        </div>
        <p className="text-slate-500 text-lg">Lesson 1</p>
      </div>
      
      <p className="text-slate-600 text-lg text-center max-w-2xl mx-auto mb-8">{intro}</p>

      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {letterGroups.map((group, index) => (
          <div key={index} className="bg-blue-50 border-2 border-blue-200 rounded-2xl p-6 flex items-center justify-center aspect-square transition-transform transform hover:-translate-y-2">
            <p 
              dir="rtl" 
              className="font-amiri text-7xl sm:text-8xl text-slate-800 font-bold tracking-widest text-center"
            >
              {group}
            </p>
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