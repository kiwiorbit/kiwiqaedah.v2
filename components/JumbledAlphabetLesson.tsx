import React, { useState, useEffect, useMemo } from 'react';
import { ARABIC_ALPHABET } from '../constants';

// A simple shuffle function
const shuffleArray = <T,>(array: T[]): T[] => {
  return [...array].sort(() => Math.random() - 0.5);
};

interface JumbledAlphabetLessonProps {
  onCompleteLesson: () => void;
  onBack: () => void;
  isLastLesson: boolean;
}

export const JumbledAlphabetLesson: React.FC<JumbledAlphabetLessonProps> = ({ onCompleteLesson, onBack, isLastLesson }) => {
  const [shuffledAlphabet, setShuffledAlphabet] = useState<(typeof ARABIC_ALPHABET)>([]);
  const [recognizedLetters, setRecognizedLetters] = useState<Set<string>>(new Set());

  useEffect(() => {
    setShuffledAlphabet(shuffleArray(ARABIC_ALPHABET));
  }, []);

  const handleLetterClick = (arabicLetter: string) => {
    setRecognizedLetters(prev => new Set(prev).add(arabicLetter));
  };

  const progress = useMemo(() => {
    return (recognizedLetters.size / ARABIC_ALPHABET.length) * 100;
  }, [recognizedLetters]);

  const allLettersRecognized = recognizedLetters.size === ARABIC_ALPHABET.length;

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
         <div className="flex items-center justify-center gap-4 mb-4">
            <div className="w-16 h-16 bg-yellow-400 rounded-full flex items-center justify-center">
                <p className="font-amiri text-3xl font-bold text-white">قم</p>
            </div>
            <h1 className="text-4xl sm:text-5xl font-extrabold text-slate-800">Jumbled Alphabet</h1>
        </div>
        <p className="text-slate-500 text-lg">Lesson 2</p>
        <p className="text-slate-600 my-6 max-w-md mx-auto">Let's see how fast you can find all the jumbled up letters. Click on each letter to mark it as recognized.</p>
      </div>

      <div className="bg-slate-100/70 p-4 rounded-xl text-center mb-8 border border-slate-200">
        <p className="font-bold text-slate-700">Practice Goal:</p>
        <p className="text-slate-600">Recognize all 28 letters in random order</p>
      </div>
      
      <div className="mb-8">
        <div className="flex justify-between items-center mb-1">
          <span className="text-sm font-bold text-slate-600">Recognition Progress</span>
          <span className="text-sm font-bold text-yellow-600">{recognizedLetters.size}/{ARABIC_ALPHABET.length}</span>
        </div>
        <div className="w-full bg-slate-200 rounded-full h-4 border border-slate-300">
          <div className="bg-yellow-400 h-full rounded-full transition-all duration-500" style={{ width: `${progress}%` }}></div>
        </div>
      </div>

      <div dir="rtl" className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-6 lg:grid-cols-8 gap-3 text-center">
        {shuffledAlphabet.map((letter) => {
            const isRecognized = recognizedLetters.has(letter.arabic);
            return (
                <button
                key={letter.name}
                onClick={() => handleLetterClick(letter.arabic)}
                className={`border-2 rounded-xl aspect-square flex items-center justify-center font-amiri text-4xl font-bold transition-colors transform hover:scale-110 ${
                    isRecognized 
                    ? 'bg-green-100 border-green-300 text-green-800'
                    : 'bg-white border-slate-200 text-slate-800 hover:bg-blue-50 hover:border-blue-300'
                }`}
                aria-label={`Identify the letter ${letter.name}`}
                >
                {letter.arabic}
                </button>
            )
        })}
      </div>

      <div className="mt-12 text-center border-t border-slate-200 pt-8">
         <button 
            onClick={onCompleteLesson}
            disabled={!allLettersRecognized}
            className="bg-green-600 text-white font-bold py-3 px-8 rounded-xl hover:bg-green-700 transition-transform transform hover:scale-105 shadow-lg text-lg disabled:bg-slate-400 disabled:cursor-not-allowed disabled:shadow-none disabled:transform-none"
        >
            {isLastLesson ? 'Complete Level' : 'Next Lesson'}
        </button>
        {!allLettersRecognized && (
            <p className="text-slate-500 mt-3 text-sm">Find all the letters to continue!</p>
        )}
      </div>
    </article>
  );
};