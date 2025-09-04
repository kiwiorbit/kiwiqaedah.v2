import React from 'react';
import { STACKED_LETTERS_PRACTICE_DATA } from '../constants';

interface StackedLettersPracticeLessonProps {
  onCompleteLesson: () => void;
  onBack: () => void;
  isLastLesson: boolean;
}

const SpacedWord: React.FC<{ word: string }> = ({ word }) => {
    // Adding letter-spacing to visually separate letters for learning purposes.
    return (
        <span style={{ letterSpacing: '0.2em' }}>
            {word}
        </span>
    );
};

export const StackedLettersPracticeLesson: React.FC<StackedLettersPracticeLessonProps> = ({ onCompleteLesson, onBack, isLastLesson }) => {
  const { title, arabicTitle, mainIcon, intro, wordGrids } = STACKED_LETTERS_PRACTICE_DATA;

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

      <div className="text-center">
        <div className="flex items-center justify-center gap-3 mb-4">
            <div className="w-16 h-16 bg-green-500 rounded-full flex items-center justify-center">
                <p className="text-3xl">{mainIcon}</p>
            </div>
            <div>
              <h1 className="text-4xl sm:text-5xl font-extrabold text-slate-800">{title}</h1>
              <p className="font-amiri text-2xl text-slate-400">{arabicTitle}</p>
            </div>
        </div>
        <p className="text-slate-500 text-lg">Lesson 4</p>
        <p className="text-slate-600 my-6 max-w-lg mx-auto border-b pb-6">{intro}</p>
      </div>

      <div dir="rtl" className="space-y-8">
        {wordGrids.map((grid, gridIndex) => (
          <div key={gridIndex} className={gridIndex > 0 ? "border-t-2 border-slate-200 pt-8" : ""}>
            <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-4">
              {grid.words.map((word, wordIndex) => (
                <div key={wordIndex} className="bg-slate-50 rounded-lg p-3 flex justify-center items-center shadow-sm border border-slate-200">
                  <p className="font-amiri text-4xl text-slate-800">
                    <SpacedWord word={word} />
                  </p>
                </div>
              ))}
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