import React from 'react';
import { CONNECTING_LETTERS_DATA } from '../constants';

interface ConnectingLettersLessonProps {
  onCompleteLesson: () => void;
  onBack: () => void;
  isLastLesson: boolean;
}

const WordGrid: React.FC<{ grid: { words: string[] } }> = ({ grid }) => (
    <div dir="rtl" className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-5 lg:grid-cols-6 gap-2">
        {grid.words.map((word, wordIndex) => (
            <div key={wordIndex} className="bg-slate-50 rounded-md p-3 flex justify-center items-center">
                <p className="font-amiri text-3xl text-slate-800">{word}</p>
            </div>
        ))}
    </div>
);

const FormulaCard: React.FC<{ formula: { result: string; parts: string[] } }> = ({ formula }) => (
    <div dir="rtl" className="flex items-center justify-center gap-4 bg-slate-100 rounded-lg py-3 px-4">
        <span className="font-amiri text-4xl text-slate-800">{formula.result}</span>
        <span className="text-slate-500 text-2xl font-bold">=</span>
        <span className="font-amiri text-4xl text-slate-800">{formula.parts[0]}</span>
        <span className="text-blue-600 text-2xl font-bold">{formula.parts[1]}</span>
        <span className="font-amiri text-4xl text-slate-800">{formula.parts[2]}</span>
    </div>
);


export const ConnectingLettersLesson: React.FC<ConnectingLettersLessonProps> = ({ onCompleteLesson, onBack, isLastLesson }) => {
  const { title, arabicTitle, mainIcon, intro, sections } = CONNECTING_LETTERS_DATA;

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

      <div className="mb-8">
        <div className="flex items-center gap-4">
          <div className="w-16 h-16 bg-emerald-500 rounded-full flex items-center justify-center shrink-0">
            <p className="font-amiri text-4xl font-bold text-white pt-1">{mainIcon}</p>
          </div>
          <div>
            <h1 className="text-4xl sm:text-5xl font-extrabold text-slate-800">{title}</h1>
            <p className="font-amiri text-2xl text-slate-400">{arabicTitle}</p>
          </div>
        </div>
        <p className="text-slate-500 text-lg mt-2">Lesson 3</p>
        <p className="text-slate-600 mt-4 max-w-2xl border-b pb-6">{intro}</p>
      </div>

      <div className="space-y-10">
        {sections.map((section, sectionIndex) => (
            <section key={sectionIndex} className="space-y-6">
                <div className="bg-slate-100 border-t-4 border-slate-300 rounded-lg p-4 text-center">
                    <h3 className="text-2xl font-extrabold text-slate-800">{section.title}</h3>
                </div>
                
                <div className="flex flex-wrap justify-center gap-4">
                    {section.formulas.map((formula, formulaIndex) => (
                        <FormulaCard key={formulaIndex} formula={formula} />
                    ))}
                </div>

                {section.grids.map((grid, gridIndex) => (
                    <WordGrid key={gridIndex} grid={grid} />
                ))}
            </section>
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