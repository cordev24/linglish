export interface Lesson {
  id: number;
  title: string;
  vocabulary: VocabularyWord[];
  exercises: Exercise[];
}

export interface VocabularyWord {
  id: number;
  word: string;
  translation: string;
  pronunciation: string;
  example: string;
  audioUrl?: string;
}

export interface Exercise {
  id: number;
  type: 'writing' | 'listening' | 'speaking';
  question: string;
  correctAnswer: string;
  hint?: string;
}

export interface UserProgress {
  completedLessons: number[];
  scores: { [lessonId: number]: number };
  practicedWords: number[];
}
