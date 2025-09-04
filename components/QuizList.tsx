import React from 'react';
import type { Level } from '../types';

interface QuizListProps {
  levels: Level[];
  onSelectLevel: (level: Level) => void;
}

const QuizList: React.FC<QuizListProps> = ({ levels, onSelectLevel }) => {
  return (
    <div className="animate-fade-in">
      <div className="text-center mb-10">
        <h1 className="text-4xl lg:text-5xl font-extrabold text-orange-800">Challenge Quiz</h1>
        <p className="text-slate-600 mt-2 text-lg">Select a level to test your knowledge!</p>
      </div>
      <div className="grid md:grid-cols-2 gap-6">
        {levels.map((level, index) => {
          return (
            <button
              key={level.id}
              onClick={() => onSelectLevel(level)}
              aria-label={`Start quiz for level ${level.title}`}
              className="w-full p-6 rounded-2xl border-2 shadow-lg transition-all transform hover:scale-105 flex items-center space-x-6 bg-white border-slate-200 hover:bg-orange-100 hover:border-orange-400"
            >
              <div className="flex-shrink-0 w-16 h-16 flex items-center justify-center rounded-full bg-white/70">
                <i className="fas fa-trophy text-3xl text-orange-400"></i>
              </div>
              <div className="text-left">
                <p className="text-md font-bold text-orange-500">Level {index + 1}</p>
                <h2 className="text-xl font-bold text-slate-800">{level.title}</h2>
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
};

export default QuizList;
