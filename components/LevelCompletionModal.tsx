import React from 'react';

interface LevelCompletionModalProps {
  onContinue: () => void;
}

const ConfettiPiece: React.FC<{ style: React.CSSProperties }> = ({ style }) => (
  <div className="confetti" style={style}></div>
);

const LevelCompletionModal: React.FC<LevelCompletionModalProps> = ({ onContinue }) => {
  const confettiCount = 50;
  const confetti = Array.from({ length: confettiCount }).map((_, i) => {
    const style: React.CSSProperties = {
      left: `${Math.random() * 100}vw`,
      animationDelay: `${Math.random() * 2}s`,
      animationDuration: `${2 + Math.random() * 3}s`,
      backgroundColor: `hsl(${Math.random() * 360}, 70%, 60%)`,
    };
    return <ConfettiPiece key={i} style={style} />;
  });

  return (
    <div 
      className="fixed inset-0 bg-black/60 z-50 flex items-center justify-center p-4 animate-fade-in"
      role="dialog"
      aria-modal="true"
      aria-labelledby="level-complete-title"
    >
      <div className="confetti-container">{confetti}</div>
      <div 
        className="bg-white rounded-2xl shadow-2xl p-6 sm:p-8 w-full max-w-md text-center relative animate-scale-in"
      >
        <div className="flex justify-center">
          <div className="w-24 h-24 bg-yellow-100 rounded-full flex items-center justify-center animate-bounce-slow">
            <i className="fas fa-trophy text-6xl text-yellow-500"></i>
          </div>
        </div>
        <h2 id="level-complete-title" className="text-3xl font-extrabold text-slate-800 mt-6">
          Level Complete!
        </h2>
        <p className="text-slate-600 mt-2 text-lg">
          Amazing job! You've mastered this level. Keep up the great work!
        </p>

        <div className="mt-8">
           <button 
              onClick={onContinue}
              className="w-full bg-green-600 text-white font-bold py-3 px-6 rounded-xl hover:bg-green-700 transition-transform transform hover:scale-105 shadow-lg"
          >
              Continue
          </button>
        </div>
      </div>
    </div>
  );
};

export default LevelCompletionModal;
