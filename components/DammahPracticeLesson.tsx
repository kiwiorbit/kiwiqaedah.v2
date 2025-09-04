import React from 'react';
import { DAMMAH_PRACTICE_DATA } from '../constants';

interface DammahPracticeLessonProps {
  onCompleteLesson: () => void;
  onBack: () => void;
  isLastLesson: boolean;
}

export const DammahPracticeLesson: React.FC<DammahPracticeLessonProps> = ({ onCompleteLesson, onBack, isLastLesson }) => {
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
            <div className="w-16 h-16 bg-green-500 rounded-full flex items-center justify-center">
                <i className="fas fa-microphone-alt text-3xl text-white"></i>
            </div>
            <div>
                <h1 className="text-4xl sm:text-5xl font-extrabold text-slate-800">Dammah Practice</h1>
                <p className="font-amiri text-2xl text-slate-500">تمرين الضمة</p>
            </div>
        </div>
        <p className="text-slate-500 text-lg">Lesson 8</p>
        <p className="text-slate-600 my-6 max-w-lg mx-auto border-b pb-6">
            Let's practice reading all the letters with the Dammah sound. Say each one out loud!
        </p>
      </div>

      <div dir="rtl" className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-6 lg:grid-cols-8 gap-4 text-center">
          {DAMMAH_PRACTICE_DATA.map((letter, index) => (
            <div
              key={index}
              className="bg-slate-50 border-2 border-slate-200 rounded-xl aspect-square flex items-center justify-center font-amiri text-5xl font-bold text-slate-800 hover:bg-green-100 hover:border-green-400 transition-colors transform hover:scale-110 cursor-pointer"
              aria-label={`Letter with Dammah: ${letter}`}
            >
              {letter}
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