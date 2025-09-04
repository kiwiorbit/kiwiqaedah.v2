import React from 'react';
import type { Lesson } from '../types';

interface GeneratedLessonContentProps {
  lesson: Lesson;
  onCompleteLesson: () => void;
  onBack: () => void;
  isLastLesson: boolean;
}

export const GeneratedLessonContent: React.FC<GeneratedLessonContentProps> = ({ lesson, onCompleteLesson, onBack, isLastLesson }) => {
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

      <div className="text-center min-h-[50vh] flex flex-col items-center justify-center">
        <div className="w-24 h-24 bg-slate-100 rounded-full flex items-center justify-center mb-6">
            <i className="fas fa-pencil-ruler text-5xl text-slate-400"></i>
        </div>
        <h1 className="text-4xl sm:text-5xl font-extrabold text-slate-800 mb-2">{lesson.title}</h1>
        <p className="text-slate-500 text-2xl mb-6">Lesson Coming Soon!</p>
        <p className="text-slate-600 max-w-md">This lesson is currently under construction. Please check back later for exciting new content!</p>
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