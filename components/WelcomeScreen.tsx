import React from 'react';

interface WelcomeScreenProps {
  onStart: () => void;
  onStartChallenge: () => void;
}

const WelcomeScreen: React.FC<WelcomeScreenProps> = ({ onStart, onStartChallenge }) => {
  return (
    <div 
      className="min-h-[90vh] flex flex-col items-center justify-center text-center animate-fade-in p-4 overflow-hidden"
      style={{ background: 'radial-gradient(circle, rgba(254,251,246,1) 0%, rgba(248,242,233,1) 100%)' }}
    >
      {/* Hero Section */}
      <div className="flex flex-col items-center mb-12">
        <div className="w-32 h-32 bg-green-100 rounded-full flex items-center justify-center mb-6 border-4 border-white shadow-lg animate-float">
            <i className="fas fa-kiwi-bird text-6xl text-green-600"></i>
        </div>
        <h1 className="text-5xl md:text-6xl lg:text-7xl font-black text-slate-800 tracking-tight">
          Welcome to <span className="text-green-700">Kiwi Qaedah</span>
        </h1>
        <p className="text-slate-600 text-lg md:text-xl mt-4 max-w-2xl">Your fun and friendly guide to learning Arabic grammar, one step at a time!</p>
      </div>

      {/* Main Action Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 w-full max-w-4xl">
        
        {/* Learning Adventure Card */}
        <div className="bg-white p-8 rounded-2xl shadow-xl flex flex-col items-center transition-all duration-300 hover:shadow-2xl hover:-translate-y-1">
          <div className="bg-blue-100 p-5 rounded-full mb-4 border-4 border-white shadow-inner">
            <i className="fas fa-book-open text-4xl text-blue-500"></i>
          </div>
          <h2 className="text-2xl font-extrabold text-slate-800 mb-2">Learning Adventure</h2>
          <p className="text-slate-600 mb-6 flex-grow">Start your journey through all the lessons from the beginning!</p>
          <button
            onClick={onStart}
            className="w-full bg-gradient-to-r from-blue-600 to-blue-500 text-white font-bold py-3 px-6 rounded-xl hover:from-blue-700 hover:to-blue-600 transition-all shadow-md hover:shadow-lg transform hover:scale-105"
          >
            Start Learning
          </button>
        </div>

        {/* Challenge Quiz Card */}
        <div className="bg-white p-8 rounded-2xl shadow-xl flex flex-col items-center transition-all duration-300 hover:shadow-2xl hover:-translate-y-1">
          <div className="bg-orange-100 p-5 rounded-full mb-4 border-4 border-white shadow-inner">
            <i className="fas fa-trophy text-4xl text-orange-400"></i>
          </div>
          <h2 className="text-2xl font-extrabold text-slate-800 mb-2">Challenge Quiz</h2>
          <p className="text-slate-600 mb-6 flex-grow">Test your knowledge with a mix of questions from all lessons.</p>
          <button
            onClick={onStartChallenge}
            className="w-full bg-gradient-to-r from-orange-500 to-orange-400 text-white font-bold py-3 px-6 rounded-xl hover:from-orange-600 hover:to-orange-500 transition-all shadow-md hover:shadow-lg transform hover:scale-105"
          >
            Start Challenge
          </button>
        </div>

      </div>
    </div>
  );
};

export default WelcomeScreen;
