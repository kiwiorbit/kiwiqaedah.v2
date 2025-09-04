import React from 'react';
import { FATHAH_LESSON_DATA } from '../constants';

interface FathahLessonProps {
  onCompleteLesson: () => void;
  onBack: () => void;
  isLastLesson: boolean;
}

export const FathahLesson: React.FC<FathahLessonProps> = ({ onCompleteLesson, onBack, isLastLesson }) => {
  const { title, arabicTitle, mainIcon, intro, explanations } = FATHAH_LESSON_DATA;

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
            <div className="w-16 h-16 bg-red-500 rounded-full flex items-center justify-center">
                <p className="font-amiri text-4xl font-bold text-white pt-1">{mainIcon}</p>
            </div>
            <div>
                <h1 className="text-4xl sm:text-5xl font-extrabold text-slate-800">{title}</h1>
                <p className="font-amiri text-2xl text-slate-500">{arabicTitle}</p>
            </div>
        </div>
        <p className="text-slate-500 text-lg">Lesson 1</p>
        <p className="text-slate-600 my-6 max-w-lg mx-auto border-b pb-6">{intro}</p>
      </div>

      <div className="grid md:grid-cols-3 gap-6 text-center">
        {explanations.map((item, index) => (
          <div key={index} className="bg-red-50 border-2 border-red-200 rounded-2xl p-6 transform hover:-translate-y-1 transition-transform">
            <div className="font-amiri text-8xl font-bold text-red-600 h-28 flex items-center justify-center">{item.arabic}</div>
            <h3 className="text-xl font-bold text-slate-800 mt-4">{item.english}</h3>
            <p className="text-slate-600 mt-1">{item.description}</p>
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