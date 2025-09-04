

import React from 'react';
// Fix: Use the 'Level' type, as 'Lesson' is not defined.
import type { Level } from '../types';

interface LessonNavigatorProps {
  lessons: Level[];
  selectedLesson: Level | null;
  onSelectLesson: (lesson: Level) => void;
}

const LessonNavigator: React.FC<LessonNavigatorProps> = ({ lessons, selectedLesson, onSelectLesson }) => {
  return (
    <aside className="w-full md:w-64 flex-shrink-0">
      <div className="bg-slate-800/50 rounded-lg p-4 sticky top-24">
        <h2 className="text-lg font-semibold text-amber-400 mb-4">Lessons</h2>
        <nav>
          <ul className="space-y-2">
            {lessons.map((lesson, index) => (
              <li key={lesson.id}>
                <button
                  onClick={() => onSelectLesson(lesson)}
                  className={`w-full text-left px-4 py-2 rounded-md transition-colors duration-200 flex items-center space-x-3 ${
                    selectedLesson?.id === lesson.id
                      ? 'bg-amber-500 text-slate-900 font-bold'
                      : 'hover:bg-slate-700/50 text-slate-300'
                  }`}
                >
                  <span className={`flex-shrink-0 w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold ${
                    selectedLesson?.id === lesson.id
                      ? 'bg-slate-900 text-amber-400'
                      : 'bg-slate-700 text-slate-200'
                  }`}>
                    {index + 1}
                  </span>
                  <span>{lesson.title}</span>
                </button>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </aside>
  );
};

export default LessonNavigator;
