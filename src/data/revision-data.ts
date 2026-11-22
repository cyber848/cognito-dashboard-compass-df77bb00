import quizData from "./physics-aqa-quiz.json";
import flashcardData from "./physics-aqa-flashcards.json";

export type QuizQuestion = {
  id: string;
  topicId: string;
  module: string;
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
};

export type Flashcard = {
  id: string;
  topicId: string;
  module: string;
  front: string;
  back: string;
};

export function getQuizQuestionsByModule(module: string): QuizQuestion[] {
  return (quizData as QuizQuestion[]).filter((q) => q.module === module);
}

export function getAllQuizQuestions(): QuizQuestion[] {
  return quizData as QuizQuestion[];
}

export function getFlashcardsByModule(module: string): Flashcard[] {
  return (flashcardData as Flashcard[]).filter((f) => f.module === module);
}

export function getAllFlashcards(): Flashcard[] {
  return flashcardData as Flashcard[];
}

export function getModules(): string[] {
  const modules = new Set<string>();
  for (const q of quizData as QuizQuestion[]) modules.add(q.module);
  return [...modules];
}
