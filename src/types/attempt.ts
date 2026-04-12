import type { Question, Quiz } from './quiz';

type QuizAttempt = Omit<Quiz, 'isPublished' | 'createdAt'>;

type QuestionAttempt = Omit<Question, 'correctAnswer'>;

export type Attempt = {
  id: number;
  quizId: number;
  startedAt: string;
  submittedAt: string | null;
  answers: unknown[];
  quiz: QuizAttempt & { questions: QuestionAttempt[] };
};
