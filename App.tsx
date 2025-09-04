import React, { useState, useEffect, useCallback } from 'react';
import Header from './components/Header';
import LessonList from './components/LessonList';
import LessonView from './components/LessonView';
import WelcomeScreen from './components/WelcomeScreen';
import SettingsModal from './components/SettingsModal';
import QuizList from './components/QuizList';
import QuizView from './components/QuizView';
import LevelCompletionModal from './components/LevelCompletionModal';
import { LEVELS } from './constants';
import type { Level, UserProgress } from './types';

type View = 'welcome' | 'map' | 'lesson' | 'quiz_map' | 'quiz';

const App: React.FC = () => {
  const [currentView, setCurrentView] = useState<View>('welcome');
  const [currentLevel, setCurrentLevel] = useState<Level | null>(null);
  const [quizLevel, setQuizLevel] = useState<Level | null>(null);
  const [currentLessonIndex, setCurrentLessonIndex] = useState<number>(0);
  const [userProgress, setUserProgress] = useState<UserProgress>([]);
  const [isSettingsModalOpen, setIsSettingsModalOpen] = useState(false);
  const [showLevelComplete, setShowLevelComplete] = useState(false);

  // Hide the pre-loader when the app is ready
  useEffect(() => {
    const loader = document.getElementById('app-loader');
    if (loader) {
      // Add a small delay to ensure content is rendered before hiding loader
      setTimeout(() => {
        loader.classList.add('hidden');
        // Optional: remove from DOM after transition
        setTimeout(() => loader.remove(), 500);
      }, 500); 
    }
  }, []);

  // Load progress from localStorage on initial render
  useEffect(() => {
    try {
      const savedProgress = localStorage.getItem('qaedahUserProgress');
      if (savedProgress) {
        setUserProgress(JSON.parse(savedProgress));
      }
    } catch (error) {
      console.error("Failed to load user progress:", error);
      setUserProgress([]);
    }
  }, []);

  // Scroll to top when the level or lesson changes.
  useEffect(() => {
    if (currentView === 'lesson' || currentView === 'quiz') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }, [currentView, currentLevel, currentLessonIndex, quizLevel]);

  // Save progress to localStorage whenever it changes
  const updateUserProgress = useCallback((newProgress: UserProgress) => {
    try {
      setUserProgress(newProgress);
      localStorage.setItem('qaedahUserProgress', JSON.stringify(newProgress));
    } catch (error) {
      console.error("Failed to save user progress:", error);
    }
  }, []);

  const handleStartAdventure = () => {
    setCurrentView('map');
  };

  const handleStartChallenge = () => {
    setCurrentView('quiz_map');
  };

  const handleSelectLevel = (level: Level) => {
    setCurrentLevel(level);
    setCurrentLessonIndex(0);
    setCurrentView('lesson');
  };

  const handleSelectQuizLevel = (level: Level) => {
    setQuizLevel(level);
    setCurrentView('quiz');
  };

  const handleCompleteLesson = () => {
    if (currentLevel) {
      const isLastLesson = currentLessonIndex === currentLevel.lessons.length - 1;
      if (isLastLesson) {
        // Level complete, update progress and show celebration modal
        const newProgress = [...new Set([...userProgress, currentLevel.id])];
        updateUserProgress(newProgress);
        setShowLevelComplete(true);
      } else {
        // Go to the next lesson within the current level
        setCurrentLessonIndex(prevIndex => prevIndex + 1);
      }
    }
  };
  
  const handleBackToMap = () => {
    setCurrentLevel(null);
    setCurrentLessonIndex(0);
    setCurrentView('map');
  };

  const handleBackToQuizMap = () => {
    setQuizLevel(null);
    setCurrentView('quiz_map');
  };

  const handleGoHome = () => {
    setCurrentLevel(null);
    setQuizLevel(null);
    setCurrentLessonIndex(0);
    setCurrentView('welcome');
  };

  const handleOpenSettings = () => setIsSettingsModalOpen(true);
  const handleCloseSettings = () => setIsSettingsModalOpen(false);

  const handleResetProgress = () => {
    updateUserProgress([]);
    handleCloseSettings();
  };
  
  const handleContinueFromCelebration = () => {
    setShowLevelComplete(false);
    handleBackToMap();
  };

  const renderContent = () => {
    switch (currentView) {
      case 'welcome':
        return <WelcomeScreen onStart={handleStartAdventure} onStartChallenge={handleStartChallenge} />;
      case 'lesson':
        return currentLevel && (
          <LessonView
            level={currentLevel}
            lessonIndex={currentLessonIndex}
            onCompleteLesson={handleCompleteLesson}
            onBack={handleBackToMap}
          />
        );
      case 'quiz_map':
        return <QuizList levels={LEVELS} onSelectLevel={handleSelectQuizLevel} />;
      case 'quiz':
        return quizLevel && (
          <QuizView
            lesson={quizLevel}
            onQuizComplete={handleBackToQuizMap}
            onBack={handleBackToQuizMap}
          />
        );
      case 'map':
      default:
        return (
          <LessonList
            levels={LEVELS}
            userProgress={userProgress}
            onSelectLevel={handleSelectLevel}
          />
        );
    }
  };

  return (
    <div className="min-h-screen bg-[#FEFBF6] text-slate-800 pb-20">
      {currentView !== 'welcome' && <Header onLogoClick={handleGoHome} onOpenSettings={handleOpenSettings} />}
      <main className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {renderContent()}
      </main>
      <SettingsModal 
        isOpen={isSettingsModalOpen}
        onClose={handleCloseSettings}
        onConfirmReset={handleResetProgress}
      />
      {showLevelComplete && <LevelCompletionModal onContinue={handleContinueFromCelebration} />}
    </div>
  );
};

export default App;