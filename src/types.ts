export type Category = "Offense" | "Defense" | "Rules" | "Late Game";

export type Difficulty = "Beginner" | "Intermediate";

export type Question = {
  id: string;
  category: Category;
  difficulty: Difficulty;
  question: string;
  choices: string[];
  correctAnswer: string;
  explanation: string;
};

export type AnswerRecord = {
  question: Question;
  selectedAnswer: string;
};

export type ProgressStats = {
  bestScore: number;
  quizzesTaken: number;
  streak: number;
  categoryTotals: Record<Category, { correct: number; attempted: number }>;
};
