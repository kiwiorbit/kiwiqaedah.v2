export interface Lesson {
  id: string;
  title: string;
  type: 'alphabet' | 'jumbled' | 'positions' | 'positions-practice' | 'different-shapes' | 'stacked-letters' | 'connecting-letters' | 'stacked-letters-practice' | 'fathah' | 'fathah-practice' | 'reading-practice' | 'kasrah' | 'kasrah-practice' | 'kasrah-alphabet-practice' | 'dammah' | 'dammah-practice' | 'dammah-word-practice' | 'harakah-practice' | 'more-harakah-practice' | 'similar-sounds' | 'similar-sounds-practice' | 'more-similar-sounds-practice' | 'placeholder';
}

export interface Level {
  id: string;
  title: string;
  lessons: Lesson[];
  quiz: QuizQuestion[];
}

// Fix: Add QuizQuestion type to be used in QuizView.tsx and constants.ts.
export interface QuizQuestion {
  question: string;
  options: string[];
  correct_answer_index: number;
  explanation: string;
}

export type UserProgress = string[]; // Array of completed level IDs