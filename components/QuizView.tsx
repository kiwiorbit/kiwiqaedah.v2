import React, { useState } from 'react';
import type { Level, QuizQuestion } from '../types';
import ErrorMessage from './ErrorMessage';

interface QuizViewProps {
  lesson: Level;
  onQuizComplete: () => void;
  onBack: () => void;
}

const QuizView: React.FC<QuizViewProps> = ({ lesson, onQuizComplete, onBack }) => {
  const questions = lesson.quiz || [];
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null);
  const [isAnswered, setIsAnswered] = useState(false);
  const [score, setScore] = useState(0);
  const [isQuizOver, setIsQuizOver] = useState(false);
  const [isQuizPassed, setIsQuizPassed] = useState(false);

  const handleAnswerSelect = (index: number) => {
    if (isAnswered) return;
    setSelectedAnswer(index);
    setIsAnswered(true);
    if (index === questions[currentQuestionIndex].correct_answer_index) {
      setScore(s => s + 1);
    }
  };
  
  const handleRetry = () => {
    setCurrentQuestionIndex(0);
    setSelectedAnswer(null);
    setIsAnswered(false);
    setScore(0);
    setIsQuizOver(false);
    setIsQuizPassed(false);
  };

  const handleNextQuestion = () => {
    if (currentQuestionIndex < questions.length - 1) {
      setCurrentQuestionIndex(i => i + 1);
      setSelectedAnswer(null);
      setIsAnswered(false);
    } else {
      // End of quiz
      setIsQuizOver(true);
      if (score >= Math.ceil(questions.length / 2)) {
          setIsQuizPassed(true);
      } else {
          setIsQuizPassed(false);
      }
    }
  };
  
  if (isQuizOver) {
    if (isQuizPassed) {
        return (
            <div className="bg-white rounded-2xl shadow-lg p-6 sm:p-8 text-center animate-fade-in max-w-lg mx-auto">
              <div className="flex justify-center">
                <div className="w-24 h-24 bg-green-100 rounded-full flex items-center justify-center animate-bounce">
                  <i className="fas fa-trophy text-6xl text-green-500"></i>
                </div>
              </div>
              <h2 className="text-3xl font-extrabold text-slate-800 mt-6">Quiz Passed!</h2>
              <p className="text-slate-600 mt-2">
                Congratulations! You've successfully completed the {lesson.title} challenge.
              </p>
              <div className="mt-8">
                 <button 
                    onClick={onQuizComplete}
                    className="w-full bg-blue-600 text-white font-bold py-3 px-6 rounded-xl hover:bg-blue-700 transition-colors"
                >
                    Back to Challenge Map
                </button>
              </div>
            </div>
        );
    } else { // Quiz failed
        return (
            <div className="bg-white rounded-2xl shadow-lg p-6 sm:p-8 text-center animate-fade-in max-w-lg mx-auto">
              <div className="flex justify-center">
                <div className="w-24 h-24 bg-red-100 rounded-full flex items-center justify-center">
                  <i className="fas fa-redo text-5xl text-red-500"></i>
                </div>
              </div>
              <h2 className="text-3xl font-extrabold text-slate-800 mt-6">Keep Practicing!</h2>
              <p className="text-slate-600 mt-2">
                You scored {score} out of {questions.length}. Don't worry, let's try that again to master it!
              </p>
              <div className="mt-8 space-y-3 sm:space-y-0 sm:flex sm:space-x-4 justify-center">
                 <button 
                    onClick={handleRetry}
                    className="w-full sm:w-auto bg-orange-500 text-white font-bold py-3 px-6 rounded-xl hover:bg-orange-600 transition-colors"
                >
                    Retry Quiz
                </button>
                 <button 
                    onClick={onBack}
                    className="w-full sm:w-auto bg-slate-200 text-slate-800 font-bold py-3 px-6 rounded-xl hover:bg-slate-300 transition-colors"
                >
                    Back to Map
                </button>
              </div>
            </div>
        );
    }
  }
  
  if (!questions || questions.length === 0) {
    return (
        <div className="bg-white rounded-2xl shadow-lg p-6 sm:p-8 animate-fade-in max-w-lg mx-auto text-center">
            <div className="flex justify-center mb-6">
                <div className="w-24 h-24 bg-orange-100 rounded-full flex items-center justify-center">
                    <i className="fas fa-trophy text-5xl text-orange-400"></i>
                </div>
            </div>
            <h2 className="text-3xl font-extrabold text-slate-800">Quiz Coming Soon!</h2>
            <p className="text-slate-600 mt-2 mb-8">This quiz is being prepared. Check back soon to test your knowledge!</p>
            <button 
                onClick={onBack}
                className="w-full sm:w-auto bg-slate-200 text-slate-800 font-bold py-3 px-6 rounded-xl hover:bg-slate-300 transition-colors"
            >
                Back to Map
            </button>
        </div>
    );
  }

  const currentQuestion = questions[currentQuestionIndex];
  const isLastQuestion = currentQuestionIndex === questions.length - 1;

  return (
    <div className="bg-white rounded-2xl shadow-lg p-6 sm:p-8 animate-fade-in relative max-w-2xl mx-auto">
      <button onClick={onBack} className="absolute top-4 left-4 text-slate-500 hover:text-slate-800 p-2 rounded-full hover:bg-slate-100" aria-label="Back to Lesson">
        <i className="fas fa-chevron-left"></i>
      </button>
      <div className="text-center mb-6">
        <p className="font-bold text-orange-600">Quiz Time!</p>
        <h2 className="text-2xl font-extrabold text-slate-800">{lesson.title}</h2>
        <div className="w-full bg-gray-200 rounded-full h-2.5 mt-4">
            <div className="bg-green-500 h-2.5 rounded-full transition-all duration-500" style={{ width: `${((currentQuestionIndex) / questions.length) * 100}%` }}></div>
        </div>
      </div>

      <div>
        <h3 className="text-xl font-bold text-center mb-6">{currentQuestion.question}</h3>
        <div className="space-y-3">
          {currentQuestion.options.map((option, index) => {
            const isCorrect = index === currentQuestion.correct_answer_index;
            const isSelected = selectedAnswer === index;
            let buttonClass = 'bg-white border-2 border-slate-300 hover:bg-slate-100';

            if (isAnswered) {
                if (isCorrect) {
                    buttonClass = 'bg-green-100 border-green-400 text-green-800';
                } else if (isSelected && !isCorrect) {
                    buttonClass = 'bg-red-100 border-red-400 text-red-800';
                } else {
                    buttonClass = 'bg-slate-50 border-slate-200 text-slate-500';
                }
            }
            return (
              <button key={index} onClick={() => handleAnswerSelect(index)} disabled={isAnswered}
                className={`w-full text-left p-4 rounded-xl shadow-sm transition-all flex items-center justify-between text-lg font-semibold ${buttonClass}`}>
                <span>{option}</span>
                { isAnswered && isCorrect && <i className="fas fa-check-circle text-xl text-green-600"></i> }
                { isAnswered && isSelected && !isCorrect && <i className="fas fa-times-circle text-xl text-red-600"></i> }
              </button>
            );
          })}
        </div>
      </div>
        {isAnswered && (
            <div className="mt-6 p-4 rounded-lg bg-indigo-50 text-indigo-800 animate-fade-in">
                <p className="font-bold">Explanation:</p>
                <p>{currentQuestion.explanation}</p>
                 <button 
                    onClick={handleNextQuestion}
                    className="mt-4 w-full bg-blue-600 text-white font-bold py-3 px-4 rounded-xl hover:bg-blue-700 transition-colors flex items-center justify-center space-x-2"
                >
                    <span>{isLastQuestion ? 'Finish Quiz' : 'Next Question'}</span>
                    <i className="fas fa-chevron-right"></i>
                </button>
            </div>
        )}
    </div>
  );
};

export default QuizView;