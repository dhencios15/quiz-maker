import type { QuestionAttempt } from '@/types/attempt';


const OPTION_LABELS = ['A', 'B', 'C', 'D', 'E', 'F'];


export function formatUserAnswer(
  question: QuestionAttempt,
  rawAnswer: string | undefined,
): string | null {
  if (rawAnswer === undefined || rawAnswer === '') return null;

  if (question.type === 'mcq') {
    const idx = parseInt(rawAnswer, 10);
    const label = OPTION_LABELS[idx] ?? String(idx + 1);
    const text = question.options[idx] ?? rawAnswer;
    return `${label}. ${text}`;
  }

  return rawAnswer;
}


export function formatExpectedAnswer(
  question: QuestionAttempt,
  expected: string | undefined,
): string | null {
  if (expected === undefined || question.type === 'code') return null;

  if (question.type === 'mcq') {
    let idx = parseInt(expected, 10);
    
    if (isNaN(idx)) {
      idx = question.options.findIndex((opt) => opt === expected);
    }
    
    if (idx === -1) {
      return expected;
    }

    const label = OPTION_LABELS[idx] ?? String(idx + 1);
    const text = question.options[idx] ?? expected;
    return `${label}. ${text}`;
  }

  return expected;
}
