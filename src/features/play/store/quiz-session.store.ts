import type { Attempt } from '@/types/attempt';
import type { Result } from '@/types/result';
import { create } from 'zustand';
import { createJSONStorage, persist } from 'zustand/middleware';

export type EventCounts = {
  tabSwitches: number;
  pastes: number;
};

type QuizSessionState = {
  attempt: Attempt | null;
  currentIndex: number;
  answers: Record<number, string>;
  events: EventCounts;
  result: Result | null;
  isSubmitted: boolean;
};

type QuizSessionActions = {
  startSession: (attempt: Attempt) => void;
  setAnswer: (questionId: number, value: string) => void;
  setCurrentIndex: (index: number) => void;
  incrementEvent: (type: keyof EventCounts) => void;
  setResult: (result: Result) => void;
  resetSession: () => void;
};

const initialState: QuizSessionState = {
  attempt: null,
  currentIndex: 0,
  answers: {},
  events: { tabSwitches: 0, pastes: 0 },
  result: null,
  isSubmitted: false,
};

export const useQuizSessionStore = create<
  QuizSessionState & QuizSessionActions
>()(
  persist(
    (set) => ({
      ...initialState,

      startSession: (attempt) =>
        set({
          ...initialState,
          attempt,
        }),

      setAnswer: (questionId, value) =>
        set((state) => ({
          answers: { ...state.answers, [questionId]: value },
        })),

      setCurrentIndex: (index) => set({ currentIndex: index }),

      incrementEvent: (type) =>
        set((state) => ({
          events: {
            ...state.events,
            [type]: state.events[type] + 1,
          },
        })),

      setResult: (result) => set({ result, isSubmitted: true }),

      resetSession: () => set(initialState),
    }),
    {
      name: 'quiz-session',
      storage: createJSONStorage(() => sessionStorage),
    },
  ),
);
