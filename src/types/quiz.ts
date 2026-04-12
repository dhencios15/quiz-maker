export type McqQuestion = {
  id: number;
  quizId: number;
  type: 'mcq';
  prompt: string;
  options: string[];
  correctAnswer: number;
  position: number;
};

export type ShortQuestion = {
  id: number;
  quizId: number;
  type: 'short';
  prompt: string;
  correctAnswer: string;
  position: number;
};

export type CodeQuestion = {
  id: number;
  quizId: number;
  type: 'code';
  prompt: string;
  position: number;
};

export type Question = McqQuestion | ShortQuestion | CodeQuestion;

export type Quiz = {
  id: number;
  title: string;
  description: string;
  isPublished: boolean;
  createdAt: string;
  timeLimitSeconds?: number | undefined;
};

export type QuizWithQuestions = Quiz & {
  questions: Question[];
};
