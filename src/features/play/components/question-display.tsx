import { Box, Text, Title } from '@mantine/core';
import { CodeQuestion } from './code-question';
import { McqQuestion } from './mcq-question';
import { ShortQuestion } from './short-question';

export type McqDisplayQuestion = {
  id: number;
  type: 'mcq';
  prompt: string;
  options: string[];
  correctAnswer?: number;
  position: number;
};

export type ShortDisplayQuestion = {
  id: number;
  type: 'short';
  prompt: string;
  correctAnswer?: string;
  position: number;
};

export type CodeDisplayQuestion = {
  id: number;
  type: 'code';
  prompt: string;
  position: number;
};

export type DisplayQuestion =
  | McqDisplayQuestion
  | ShortDisplayQuestion
  | CodeDisplayQuestion;

type QuestionDisplayProps = {
  question: DisplayQuestion;
  index: number;
  showAnswer?: boolean;
  value?: string;
  onChange?: (value: string) => void;
};

export const QuestionDisplay = ({
  question,
  index,
  showAnswer = false,
  value,
  onChange,
}: QuestionDisplayProps) => {
  const noop = () => {};

  return (
    <Box>
      <Text
        size="sm"
        fw={700}
        tt="uppercase"
        mb="md"
        style={{ letterSpacing: '0.08em', color: 'var(--primary)' }}
      >
        Question {index + 1}
      </Text>

      <Title
        order={2}
        mb="xl"
        style={{ fontFamily: 'Manrope, sans-serif', lineHeight: 1.35 }}
      >
        {question.prompt}
      </Title>

      {question.type === 'mcq' && (
        <McqQuestion
          question={question}
          selectedIndex={value !== undefined ? Number(value) : null}
          onSelect={(i) => onChange?.(String(i)) ?? noop()}
          showAnswer={showAnswer}
          correctAnswer={question.correctAnswer}
        />
      )}
      {question.type === 'short' && (
        <ShortQuestion
          value={value ?? ''}
          onChange={onChange ?? noop}
          showAnswer={showAnswer}
          correctAnswer={question.correctAnswer}
        />
      )}
      {question.type === 'code' && (
        <CodeQuestion
          value={value ?? ''}
          onChange={onChange ?? noop}
          showAnswer={showAnswer}
        />
      )}
    </Box>
  );
};
