import React from 'react';
import { DIFFERENT_LETTER_SHAPES_DATA } from '../constants';

interface DifferentLetterShapesLessonProps {
  onCompleteLesson: () => void;
  onBack: () => void;
  isLastLesson: boolean;
}

const ExplanationCard: React.FC<{ item: typeof DIFFERENT_LETTER_SHAPES_DATA.explanations[0] }> = ({ item }) => (
    <div className="bg-violet-50 border border-violet-200 rounded-2xl p-6 flex flex-col sm:flex-row justify-between items-center gap-6">
        {/* Text content on the left */}
        <div className="flex-1 text-center sm:text-left">
            <h3 className="font-bold text-violet-800 text-2xl">{item.title}</h3>
            <p className="text-slate-600 mt-2 text-lg leading-relaxed">{item.description}</p>
        </div>
        {/* Large example/shape on the right */}
        <div className="shrink-0 mt-4 sm:mt-0">
            {item.shapes && (
                <p className="font-amiri text-6xl text-violet-700">
                    {item.shapes.join('  ')}
                </p>
            )}
            {item.example && (
                 <p className="font-amiri text-7xl text-violet-700">{item.example}</p>
            )}
        </div>
    </div>
);

const ShapeComparison: React.FC<{ item: typeof DIFFERENT_LETTER_SHAPES_DATA.shapeComparisons[0] }> = ({ item }) => (
    <div className="flex items-center justify-center gap-2 bg-slate-50 rounded-lg py-2 px-4 shadow-sm border border-slate-200">
        <span className="font-amiri text-3xl text-slate-800">{item.letter}</span>
        <span className="text-slate-500 text-lg font-bold">=</span>
        <span className="font-amiri text-3xl text-slate-800">{item.shape}</span>
    </div>
);

const WordGrid: React.FC<{ grid: typeof DIFFERENT_LETTER_SHAPES_DATA.wordGrids[0] }> = ({ grid }) => (
    <>
        {grid.separator && <hr className="my-6 border-slate-200" />}
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
            {grid.words.map((word, wordIndex) => (
                <div key={wordIndex} className="bg-slate-50 rounded-md p-3 flex justify-center items-center">
                    <p className="font-amiri text-3xl text-slate-800">{word}</p>
                </div>
            ))}
        </div>
    </>
);


export const DifferentLetterShapesLesson: React.FC<DifferentLetterShapesLessonProps> = ({ onCompleteLesson, onBack, isLastLesson }) => {
  const { title, arabicTitle, mainIcon, explanations, shapeComparisons, wordGrids } = DIFFERENT_LETTER_SHAPES_DATA;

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
            <div className="w-16 h-16 bg-violet-500 rounded-full flex items-center justify-center">
                <p className="font-amiri text-3xl font-bold text-white">{mainIcon}</p>
            </div>
            <div>
                <h1 className="text-4xl sm:text-5xl font-extrabold text-slate-800">{title}</h1>
                <p className="font-amiri text-2xl text-slate-500">{arabicTitle}</p>
            </div>
        </div>
        <p className="text-slate-500 text-lg">Lesson 1</p>
        <p className="text-slate-600 my-6 max-w-lg mx-auto border-b pb-6">Some letters have more than one shape. Let's learn to spot them using the guide below.</p>
      </div>

      <div className="space-y-10">
        {/* Section 1: Taa Marbuta */}
        <section>
            <ExplanationCard item={explanations[0]} />
            <div dir="rtl" className="mt-4 grid grid-cols-1 gap-2">
                {wordGrids.slice(0, 4).map((grid, index) => <WordGrid key={index} grid={grid} />)}
            </div>
        </section>

        {/* Section 2: Alif with Hamza */}
        <section>
            <ExplanationCard item={explanations[1]} />
            <div dir="rtl" className="mt-4 grid grid-cols-1 gap-2">
                {wordGrids.slice(4, 5).map((grid, index) => <WordGrid key={index} grid={grid} />)}
            </div>
        </section>

        {/* Section 3: Spot the Difference */}
        <section>
            <div className="bg-slate-100 border border-slate-200 rounded-lg p-4 text-center">
                <h3 className="text-2xl font-extrabold text-slate-800">Spot the Difference</h3>
                <p className="text-slate-600 mt-1">Some letters change their basic shape when they connect.</p>
            </div>
            <div className="flex flex-wrap justify-center gap-4 my-6">
                {shapeComparisons.map((item, index) => <ShapeComparison key={index} item={item} />)}
            </div>
            <div dir="rtl" className="grid grid-cols-1 gap-2">
                {wordGrids.slice(5).map((grid, index) => <WordGrid key={index} grid={grid} />)}
            </div>
        </section>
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