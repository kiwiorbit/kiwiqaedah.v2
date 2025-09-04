import React from 'react';

interface CompletionModalProps {
  onNextLesson: () => void;
  onBackToMap: () => void;
  isLastLesson: boolean;
}

const CompletionModal: React.FC<CompletionModalProps> = ({ onNextLesson, onBackToMap, isLastLesson }) => {
  return (
    <div className="bg-white rounded-2xl shadow-lg p-6 sm:p-8 text-center animate-fade-in max-w-lg mx-auto">
      <div className="flex justify-center">
        <div className="w-24 h-24 bg-yellow-300 rounded-full flex items-center justify-center animate-bounce">
          <i className="fas fa-star text-6xl text-white"></i>
        </div>
      </div>
      <h2 className="text-3xl font-extrabold text-slate-800 mt-6">Lesson Complete!</h2>
      <p className="text-slate-600 mt-2">
        {isLastLesson ? "Congratulations! You've completed all the lessons!" : "Amazing job! You've unlocked the next challenge."}
      </p>
      <div className="mt-8 space-y-3 sm:space-y-0 sm:flex sm:space-x-4 justify-center">
         <button 
            onClick={onNextLesson}
            className="w-full sm:w-auto bg-green-600 text-white font-bold py-3 px-6 rounded-xl hover:bg-green-700 transition-colors flex items-center justify-center space-x-2"
        >
            <span>{isLastLesson ? 'Finish' : 'Next Lesson'}</span>
            {!isLastLesson && <i className="fas fa-chevron-right"></i>}
        </button>
         <button 
            onClick={onBackToMap}
            className="w-full sm:w-auto bg-slate-200 text-slate-800 font-bold py-3 px-6 rounded-xl hover:bg-slate-300 transition-colors"
        >
            Back to Map
        </button>
      </div>
    </div>
  );
};

export default CompletionModal;