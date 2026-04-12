export const quizKeys = {
  all: ['quizzes'] as const,
  lists: () => [...quizKeys.all, 'list'] as const,
  detail: (id: number) => [...quizKeys.all, 'detail', id] as const,
};
