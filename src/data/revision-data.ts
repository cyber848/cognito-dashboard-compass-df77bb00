import physicsQuiz from "./physics-aqa-quiz.json";
import physicsFlashcards from "./physics-aqa-flashcards.json";
import chemistryQuiz from "./chemistry-aqa-quiz.json";
import chemistryFlashcards from "./chemistry-aqa-flashcards.json";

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

export type Subject = "physics" | "chemistry";

const SUBJECT_DATA: Record<Subject, { quiz: QuizQuestion[]; flashcards: Flashcard[] }> = {
  physics: {
    quiz: physicsQuiz as QuizQuestion[],
    flashcards: physicsFlashcards as Flashcard[],
  },
  chemistry: {
    quiz: chemistryQuiz as QuizQuestion[],
    flashcards: chemistryFlashcards as Flashcard[],
  },
};

export function getQuizQuestionsByModule(subject: Subject, module: string): QuizQuestion[] {
  return SUBJECT_DATA[subject].quiz.filter((q) => q.module === module);
}

export function getAllQuizQuestions(subject: Subject): QuizQuestion[] {
  return SUBJECT_DATA[subject].quiz;
}

export function getFlashcardsByModule(subject: Subject, module: string): Flashcard[] {
  return SUBJECT_DATA[subject].flashcards.filter((f) => f.module === module);
}

export function getAllFlashcards(subject: Subject): Flashcard[] {
  return SUBJECT_DATA[subject].flashcards;
}

export function getModules(subject: Subject): string[] {
  const modules = new Set<string>();
  for (const q of SUBJECT_DATA[subject].quiz) modules.add(q.module);
  return [...modules];
}
