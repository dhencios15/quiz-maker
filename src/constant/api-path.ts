export const apiPath = {
  quizzes: '/quizzes',
  questions: '/questions',
  attempts: '/attempts',
  answer: '/answer',
  submit: '/submit',
  events: '/events',
} as const;

type PathId = string | number;

export const apiPathBuilder = {
  quizById: (quizId: PathId): string => `${apiPath.quizzes}/${quizId}`,
  quizQuestions: (quizId: PathId): string => `${apiPath.quizzes}/${quizId}${apiPath.questions}`,
  questionById: (questionId: PathId): string => `${apiPath.questions}/${questionId}`,
  attemptById: (attemptId: PathId): string => `${apiPath.attempts}/${attemptId}`,
  attemptAnswer: (attemptId: PathId): string => `${apiPath.attempts}/${attemptId}${apiPath.answer}`,
  attemptSubmit: (attemptId: PathId): string => `${apiPath.attempts}/${attemptId}${apiPath.submit}`,
  attemptEvents: (attemptId: PathId): string => `${apiPath.attempts}/${attemptId}${apiPath.events}`,
} as const;
