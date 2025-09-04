import React from 'react';
import type { Level, UserProgress } from '../types';

interface LessonListProps {
  levels: Level[];
  userProgress: UserProgress;
  onSelectLevel: (level: Level) => void;
}

const LessonList: React.FC<LessonListProps> = ({ levels, userProgress, onSelectLevel }) => {
  const isLevelCompleted = (levelId: string) => userProgress.includes(levelId);

  const getLevelStatusIcon = (level: Level) => {
    if (isLevelCompleted(level.id)) {
      return <i className="fas fa-star text-3xl text-yellow-400"></i>;
    }
    return <i className="fas fa-play-circle text-3xl text-green-500"></i>;
  };

  const statusColors = {
    completed: 'bg-yellow-100 border-yellow-400',
    unlocked: 'bg-white border-slate-200 hover:bg-green-100 hover:border-green-400',
  };

  return (
    <div className="animate-fade-in">
      <div className="text-center mb-10">
        <h1 className="text-4xl lg:text-5xl font-extrabold text-blue-800">Choose Your Adventure!</h1>
        <p className="text-slate-600 mt-2 text-lg">Select any level to start your learning adventure!</p>
      </div>
      <div className="grid md:grid-cols-2 gap-6">
        {levels.map((level, index) => {
          const completed = isLevelCompleted(level.id);
          const status = completed ? 'completed' : 'unlocked';

          return (
            <button
              key={level.id}
              onClick={() => onSelectLevel(level)}
              aria-label={`Start level ${level.title}`}
              className={`w-full p-6 rounded-2xl border-2 shadow-lg transition-all transform hover:scale-105 flex items-center space-x-6 ${statusColors[status]}`}
            >
              <div className="flex-shrink-0 w-16 h-16 flex items-center justify-center rounded-full bg-white/70">{getLevelStatusIcon(level)}</div>
              <div className="text-left">
                <p className="text-md font-bold text-blue-500">Level {index + 1}</p>
                <h2 className="text-xl font-bold text-slate-800">{level.title}</h2>
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
};

export default LessonList;