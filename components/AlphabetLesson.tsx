import React, { useState } from 'react';
import { ARABIC_ALPHABET } from '../constants';

interface AlphabetLessonProps {
  onCompleteLesson: () => void;
  onBack: () => void;
}

const PrayerCard: React.FC = () => (
  <div className="bg-orange-400 rounded-2xl shadow-lg p-6 w-full mb-8 animate-fade-in">
    <h2 className="text-2xl font-black text-white text-center mb-4">Before we begin, we say...</h2>
    <div className="bg-white/90 rounded-xl p-6">
      <div className="mb-4">
        <p className="font-amiri text-4xl font-bold text-slate-800 leading-tight text-center">أَعُوذُ بِاللهِ مِنَ الشَّيْطَانِ الرَّجِيمِ</p>
        <p className="text-slate-600 mt-1 text-center">I ask Allah to keep me safe from the doomed Shaytan.</p>
      </div>
      <div>
        <p className="font-amiri text-4xl font-bold text-slate-800 leading-tight text-center">بِسْمِ اللهِ الرَّحْمَنِ الرَّحِيمِ</p>
        <p className="text-slate-600 mt-1 text-center">I start in the name of Allah, the Most Merciful, the Most Kind.</p>
      </div>
    </div>
  </div>
);

const LetterModal: React.FC<{
  letter: { 
    arabic: string; 
    name: string; 
    example: { arabic: string; transliteration: string; translation: string; };
  };
  onClose: () => void;
  onPronounce: (letter: string) => void;
}> = ({ letter, onClose, onPronounce }) => {
  return (
    <div 
      className="fixed inset-0 bg-black/60 z-50 flex items-center justify-center p-4 animate-fade-in"
      onClick={onClose}
    >
      <div 
        className="bg-white rounded-2xl shadow-2xl p-6 sm:p-8 w-full max-w-sm text-center relative"
        onClick={(e) => e.stopPropagation()} // Prevent closing modal when clicking inside
      >
        <button onClick={onClose} className="absolute top-2 right-2 text-slate-400 hover:text-slate-800 text-2xl px-2">&times;</button>
        <p className="font-amiri text-8xl font-bold text-blue-800">{letter.arabic}</p>
        <p className="text-3xl font-bold text-slate-700 mt-4">{letter.name}</p>
        
        <div className="mt-6">
          <h3 className="text-lg font-bold text-slate-600 mb-2">Example:</h3>
          <div dir="rtl" className="bg-amber-50 p-3 rounded-xl border border-amber-200 flex flex-col sm:flex-row items-center gap-2 sm:gap-4">
            <p className="text-3xl font-amiri text-amber-900">{letter.example.arabic}</p>
            <p dir="ltr" className="text-md text-slate-700 text-center sm:text-left">({letter.example.transliteration} - {letter.example.translation})</p>
          </div>
        </div>

        <button 
          onClick={() => onPronounce(letter.arabic)}
          className="mt-6 bg-blue-100 text-blue-700 w-16 h-16 rounded-full flex items-center justify-center hover:bg-blue-200 transition-colors shadow-md"
          aria-label={`Pronounce the letter ${letter.name}`}
        >
          <i className="fas fa-volume-up text-2xl"></i>
        </button>
      </div>
    </div>
  );
};


export const AlphabetLesson: React.FC<AlphabetLessonProps> = ({ onCompleteLesson, onBack }) => {
  const [selectedLetter, setSelectedLetter] = useState<(typeof ARABIC_ALPHABET[0]) | null>(null);
  
  const handlePronounce = (letter: string) => {
    // TODO: Add custom audio pronunciation logic here in the future.
    console.log(`Pronounce button clicked for: ${letter}`);
  };

  return (
    <>
      <PrayerCard />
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
          <h1 className="text-4xl sm:text-5xl font-extrabold text-blue-800 mb-2 font-amiri">The Arabic Alphabet</h1>
          <p className="text-slate-600 mb-8 border-b border-slate-200 pb-4">Tap on a letter to learn it!</p>
        </div>

        <div dir="rtl" className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-6 lg:grid-cols-7 gap-4 text-center">
          {ARABIC_ALPHABET.map((letter) => (
            <button
              key={letter.name}
              onClick={() => setSelectedLetter(letter)}
              className="bg-slate-50 border-2 border-slate-200 rounded-xl aspect-square flex items-center justify-center font-amiri text-5xl font-bold text-slate-800 hover:bg-blue-100 hover:border-blue-400 transition-colors transform hover:scale-110"
              aria-label={`Learn about the letter ${letter.name}`}
            >
              {letter.arabic}
            </button>
          ))}
        </div>

        <div className="mt-12 text-center border-t border-slate-200 pt-8">
           <button 
              onClick={onCompleteLesson}
              className="bg-green-600 text-white font-bold py-3 px-8 rounded-xl hover:bg-green-700 transition-transform transform hover:scale-105 shadow-lg text-lg"
          >
              Next Lesson
          </button>
        </div>
      </article>

      {selectedLetter && (
        <LetterModal 
          letter={selectedLetter}
          onClose={() => setSelectedLetter(null)}
          onPronounce={handlePronounce}
        />
      )}
    </>
  );
};