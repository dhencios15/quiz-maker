import type { Question, Quiz } from './quiz';

type QuizAttempt = Omit<Quiz, 'isPublished' | 'createdAt'>;

type DistributiveOmit<T, K extends PropertyKey> = T extends unknown
  ? Omit<T, K>
  : never;
export type QuestionAttempt = DistributiveOmit<Question, 'correctAnswer'>;

export type Attempt = {
  id: number;
  quizId: number;
  startedAt: string;
  submittedAt: string | null;
  answers: unknown[];
  quiz: QuizAttempt & { questions: QuestionAttempt[] };
};
