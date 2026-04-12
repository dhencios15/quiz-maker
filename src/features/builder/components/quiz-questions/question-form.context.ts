import type { Question } from '@/types/quiz';
import { createFormContext } from '@mantine/form';

export const QuestionType = {
  mcq: 'mcq',
  short: 'short',
  code: 'code',
} as const;
export type QuestionType = (typeof QuestionType)[keyof typeof QuestionType];

export type QuestionFormValues = {
  type: QuestionType;
  prompt: string;
  position: number;
  // MCQ-specific (always present in form, ignored for other types)
  options: string[];
  correctAnswerIndex: number; // -1 = none selected
  // Short answer-specific
  correctAnswerText: string;
};

export const defaultFormValues: QuestionFormValues = {
  type: 'mcq',
  prompt: '',
  position: 0,
  options: ['', ''],
  correctAnswerIndex: -1,
  correctAnswerText: '',
};

// Map a saved Question back into form values for edit mode
export function questionToFormValues(q: Question): QuestionFormValues {
  if (q.type === 'mcq') {
    return {
      type: 'mcq',
      prompt: q.prompt,
      position: q.position,
      options: q.options,
      correctAnswerIndex: q.correctAnswer, // number
      correctAnswerText: '',
    };
  }
  if (q.type === 'short') {
    return {
      type: 'short',
      prompt: q.prompt,
      position: q.position,
      options: ['', ''],
      correctAnswerIndex: -1,
      correctAnswerText: q.correctAnswer, // string
    };
  }
  // code
  return {
    type: 'code',
    prompt: q.prompt,
    position: q.position,
    options: ['', ''],
    correctAnswerIndex: -1,
    correctAnswerText: '',
  };
}

// Transform flat form values → discriminated union for the API
export const toCreateInput = (values: QuestionFormValues) => {
  if (values.type === 'mcq') {
    return {
      type: 'mcq' as const,
      prompt: values.prompt,
      options: values.options,
      correctAnswer: values.correctAnswerIndex,
    };
  }
  if (values.type === 'short') {
    return {
      type: 'short' as const,
      prompt: values.prompt,
      correctAnswer: values.correctAnswerText,
    };
  }
  return {
    type: 'code' as const,
    prompt: values.prompt,
  };
};

// Transform flat form values → partial update payload
export const toUpdateInput = (
  values: QuestionFormValues,
  original: Question,
) => {
  const base = { prompt: values.prompt };
  if (original.type === 'mcq') {
    return {
      ...base,
      options: values.options,
      correctAnswer: values.correctAnswerIndex,
    };
  }
  if (original.type === 'short') {
    return { ...base, correctAnswer: values.correctAnswerText };
  }
  return base; // code: only prompt
};

export const [QuestionFormProvider, useQuestionFormContext, useQuestionForm] =
  createFormContext<QuestionFormValues>();
