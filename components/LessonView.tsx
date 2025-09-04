import React from 'react';
import type { Level } from '../types';
import ErrorMessage from './ErrorMessage';
import { AlphabetLesson } from './AlphabetLesson';
import { JumbledAlphabetLesson } from './JumbledAlphabetLesson';
import { GeneratedLessonContent } from './GeneratedLessonContent';
import { LetterPositionsLesson } from './LetterPositionsLesson';
import { LetterPositionPracticeLesson } from './LetterPositionPracticeLesson';
import { DifferentLetterShapesLesson } from './DifferentLetterShapesLesson';
import { StackedLettersLesson } from './StackedLettersLesson';
import { ConnectingLettersLesson } from './ConnectingLettersLesson';
import { StackedLettersPracticeLesson } from './StackedLettersPracticeLesson';
import { FathahLesson } from './FathahLesson';
import { FathahPracticeLesson } from './FathahPracticeLesson';
import { ReadingPracticeLesson } from './ReadingPracticeLesson';
import { KasrahLesson } from './KasrahLesson';
import { KasrahPracticeLesson } from './KasrahPracticeLesson';
import { DammahLesson } from './DammahLesson';
import { DammahPracticeLesson } from './DammahPracticeLesson';
import { KasrahAlphabetPracticeLesson } from './KasrahAlphabetPracticeLesson';
import { DammahWordPracticeLesson } from './DammahWordPracticeLesson';
import { HarakahPracticeLesson } from './HarakahPracticeLesson';
import { MoreHarakahPracticeLesson } from './MoreHarakahPracticeLesson';
import { SimilarSoundsLesson } from './SimilarSoundsLesson';
import { SimilarSoundsPracticeLesson } from './SimilarSoundsPracticeLesson';
import { MoreSimilarSoundsPracticeLesson } from './MoreSimilarSoundsPracticeLesson';

interface LessonViewProps {
  level: Level;
  lessonIndex: number;
  onCompleteLesson: () => void;
  onBack: () => void;
}

const LessonView: React.FC<LessonViewProps> = ({ level, lessonIndex, onCompleteLesson, onBack }) => {
  const lesson = level.lessons[lessonIndex];
  const isLastLessonInLevel = lessonIndex === level.lessons.length - 1;

  if (!lesson) {
    return <ErrorMessage message="Lesson not found." />;
  }

  switch (lesson.type) {
    case 'alphabet':
      return <AlphabetLesson onBack={onBack} onCompleteLesson={onCompleteLesson} />;
    case 'jumbled':
      return <JumbledAlphabetLesson onBack={onBack} onCompleteLesson={onCompleteLesson} isLastLesson={isLastLessonInLevel} />;
    case 'positions':
      return <LetterPositionsLesson onBack={onBack} onCompleteLesson={onCompleteLesson} isLastLesson={isLastLessonInLevel} />;
    case 'positions-practice':
      return <LetterPositionPracticeLesson onBack={onBack} onCompleteLesson={onCompleteLesson} isLastLesson={isLastLessonInLevel} />;
    case 'different-shapes':
      return <DifferentLetterShapesLesson onBack={onBack} onCompleteLesson={onCompleteLesson} isLastLesson={isLastLessonInLevel} />;
    case 'stacked-letters':
      return <StackedLettersLesson onBack={onBack} onCompleteLesson={onCompleteLesson} isLastLesson={isLastLessonInLevel} />;
    case 'connecting-letters':
      return <ConnectingLettersLesson onBack={onBack} onCompleteLesson={onCompleteLesson} isLastLesson={isLastLessonInLevel} />;
    case 'stacked-letters-practice':
      return <StackedLettersPracticeLesson onBack={onBack} onCompleteLesson={onCompleteLesson} isLastLesson={isLastLessonInLevel} />;
    case 'fathah':
      return <FathahLesson onBack={onBack} onCompleteLesson={onCompleteLesson} isLastLesson={isLastLessonInLevel} />;
    case 'fathah-practice':
      return <FathahPracticeLesson onBack={onBack} onCompleteLesson={onCompleteLesson} isLastLesson={isLastLessonInLevel} />;
    case 'reading-practice':
      return <ReadingPracticeLesson onBack={onBack} onCompleteLesson={onCompleteLesson} isLastLesson={isLastLessonInLevel} />;
    case 'kasrah':
      return <KasrahLesson onBack={onBack} onCompleteLesson={onCompleteLesson} isLastLesson={isLastLessonInLevel} />;
    case 'kasrah-practice':
      return <KasrahPracticeLesson onBack={onBack} onCompleteLesson={onCompleteLesson} isLastLesson={isLastLessonInLevel} />;
    case 'kasrah-alphabet-practice':
      return <KasrahAlphabetPracticeLesson onBack={onBack} onCompleteLesson={onCompleteLesson} isLastLesson={isLastLessonInLevel} />;
    case 'dammah':
      return <DammahLesson onBack={onBack} onCompleteLesson={onCompleteLesson} isLastLesson={isLastLessonInLevel} />;
    case 'dammah-practice':
      return <DammahPracticeLesson onBack={onBack} onCompleteLesson={onCompleteLesson} isLastLesson={isLastLessonInLevel} />;
    case 'dammah-word-practice':
      return <DammahWordPracticeLesson onBack={onBack} onCompleteLesson={onCompleteLesson} isLastLesson={isLastLessonInLevel} />;
    case 'harakah-practice':
      return <HarakahPracticeLesson onBack={onBack} onCompleteLesson={onCompleteLesson} isLastLesson={isLastLessonInLevel} />;
    case 'more-harakah-practice':
      return <MoreHarakahPracticeLesson onBack={onBack} onCompleteLesson={onCompleteLesson} isLastLesson={isLastLessonInLevel} />;
    case 'similar-sounds':
      return <SimilarSoundsLesson onBack={onBack} onCompleteLesson={onCompleteLesson} isLastLesson={isLastLessonInLevel} />;
    case 'similar-sounds-practice':
      return <SimilarSoundsPracticeLesson onBack={onBack} onCompleteLesson={onCompleteLesson} isLastLesson={isLastLessonInLevel} />;
    case 'more-similar-sounds-practice':
      return <MoreSimilarSoundsPracticeLesson onBack={onBack} onCompleteLesson={onCompleteLesson} isLastLesson={isLastLessonInLevel} />;
    case 'placeholder':
      return <GeneratedLessonContent lesson={lesson} isLastLesson={isLastLessonInLevel} onBack={onBack} onCompleteLesson={onCompleteLesson} />;
    default:
      // This is a failsafe for exhaustive type checking
      const exhaustiveCheck: never = lesson.type;
      console.error(`Unhandled lesson type: ${exhaustiveCheck}`);
      return <ErrorMessage message="Unknown lesson type." />;
  }
};

export default LessonView;