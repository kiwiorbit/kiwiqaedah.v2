import React, { useState } from 'react';
import { LETTER_POSITIONS } from '../constants';

interface LetterPositionsLessonProps {
  onCompleteLesson: () => void;
  onBack: () => void;
  isLastLesson: boolean;
}

const InfoCard: React.FC<{ title: string; children: React.ReactNode, arabicExample?: string }> = ({ title, children, arabicExample }) => (
  <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
    <p className="font-bold text-blue-800">{title}</p>
    <p className="text-slate-600 mt-1">{children}</p>
    {arabicExample && <p className="font-amiri text-4xl text-right mt-2 text-blue-900">{arabicExample}</p>}
  </div>
);

const InfoModal: React.FC<{ onClose: () => void }> = ({ onClose }) => {
  const dotExamples = [
    { alone: 'ب', beginning: 'بـ' },
    { alone: 'ت', beginning: 'تـ' },
    { alone: 'ث', beginning: 'ثـ' },
    { alone: 'ن', beginning: 'نـ' },
    { alone: 'ش', beginning: 'شـ' },
    { alone: 'ق', beginning: 'قـ' },
    { alone: 'ف', beginning: 'فـ' },
  ];

  return (
    <div
      className="fixed inset-0 bg-black/60 z-50 flex items-center justify-center p-4 animate-fade-in"
      onClick={onClose}
    >
      <div
        className="bg-white rounded-2xl shadow-2xl p-6 sm:p-8 w-full max-w-md text-center relative max-h-[90vh] overflow-y-auto"
        onClick={(e) => e.stopPropagation()}
      >
        <button onClick={onClose} className="absolute top-2 right-2 text-slate-400 hover:text-slate-800 text-2xl px-2">&times;</button>
        <div className="flex flex-col items-center">
          <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mb-4">
              <i className="fas fa-info-circle text-4xl text-blue-500"></i>
          </div>
          <h2 className="text-2xl font-extrabold text-slate-800">A Quick Tip!</h2>
          <p className="text-slate-600 mt-2 mb-6">
            Notice how the number of dots and their positions stay the same when the letters change shape.
          </p>
        </div>
        
        <div className="space-y-4 font-amiri text-6xl text-slate-800">
            {dotExamples.map((ex, index) => (
                <div key={index} className="flex items-center justify-center gap-4 sm:gap-8">
                    <span>{ex.beginning}</span>
                    <i className="fas fa-arrow-left text-2xl text-slate-400"></i>
                    <span>{ex.alone}</span>
                </div>
            ))}
        </div>
      </div>
    </div>
  );
};

export const LetterPositionsLesson: React.FC<LetterPositionsLessonProps> = ({ onCompleteLesson, onBack, isLastLesson }) => {
  const [isInfoModalOpen, setIsInfoModalOpen] = useState(false);

  return (
    <>
      <article className="bg-white rounded-2xl shadow-lg p-6 sm:p-8 animate-fade-in">
        <div className="flex justify-between items-center mb-6">
          <button 
              onClick={onBack} 
              className="inline-flex items-center gap-2 text-slate-600 hover:text-blue-600 font-bold transition-colors" 
              aria-label="Back to Levels"
          >
            <i className="fas fa-arrow-left"></i>
            <span>Back to Levels</span>
          </button>
          <button 
            onClick={() => setIsInfoModalOpen(true)}
            className="w-10 h-10 bg-blue-100 text-blue-600 rounded-full flex items-center justify-center hover:bg-blue-200 transition-colors"
            aria-label="More information about letter positions"
          >
            <i className="fas fa-info text-lg"></i>
          </button>
        </div>

        <div className="text-center">
           <div className="flex items-center justify-center gap-3 mb-4">
              <div className="w-16 h-16 bg-blue-500 rounded-full flex items-center justify-center">
                  <p className="font-amiri text-3xl font-bold text-white">ب ت ث</p>
              </div>
              <h1 className="text-4xl sm:text-5xl font-extrabold text-slate-800">Letter Positions</h1>
          </div>
          <p className="text-slate-500 text-lg">Lesson 3</p>
          <p className="text-slate-600 my-6 max-w-lg mx-auto border-b pb-6">Most letters change shape when they are at the beginning, middle, or end of a word. Let's see how!</p>
        </div>

        <div className="grid md:grid-cols-3 gap-4 mb-8">
          <InfoCard title="Beginning of a word" arabicExample="عـ">Has a small connecting line after it.</InfoCard>
          <InfoCard title="Middle of a word" arabicExample="ـحـ">Has connecting lines before and after it.</InfoCard>
          <InfoCard title="End of a word" arabicExample="ـز">Has a small connecting line before it.</InfoCard>
        </div>
        
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
          {LETTER_POSITIONS.map(({ letter, forms }) => (
            <div key={letter} className="bg-slate-50 border border-slate-200 rounded-lg p-4 transition-transform hover:scale-105 hover:shadow-md">
              <div className="text-center border-b border-slate-200 pb-2 mb-3">
                <p className="font-amiri text-5xl font-bold text-slate-800">{forms.alone}</p>
              </div>
              <dl className="grid grid-cols-2 gap-x-4 gap-y-2 text-center">
                <div>
                  <dt className="text-xs font-semibold text-slate-500 uppercase">Alone</dt>
                  <dd className="font-amiri text-3xl text-slate-700">{forms.alone}</dd>
                </div>
                <div>
                  <dt className="text-xs font-semibold text-slate-500 uppercase">Beginning</dt>
                  <dd className="font-amiri text-3xl text-slate-700">{forms.beginning}</dd>
                </div>
                <div>
                  <dt className="text-xs font-semibold text-slate-500 uppercase">Middle</dt>
                  <dd className="font-amiri text-3xl text-slate-700">{forms.middle}</dd>
                </div>
                <div>
                  <dt className="text-xs font-semibold text-slate-500 uppercase">End</dt>
                  <dd className="font-amiri text-3xl text-slate-700">{forms.end}</dd>
                </div>
              </dl>
            </div>
          ))}
        </div>

        <div className="mt-8 bg-yellow-50 border-l-4 border-yellow-400 p-4 rounded-r-lg">
            <p className="font-bold text-yellow-800">Spot the "Naughty" Letters!</p>
            <p className="text-yellow-700 mt-1">Some letters (like <span className="font-amiri font-bold">ا, د, ذ, ر, ز</span>) don't connect to the letter after them. Can you see them in the table?</p>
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

      {isInfoModalOpen && <InfoModal onClose={() => setIsInfoModalOpen(false)} />}
    </>
  );
};