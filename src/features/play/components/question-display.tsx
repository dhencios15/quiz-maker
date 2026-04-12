import { Box, Text, Title } from '@mantine/core';
import { CodeQuestion } from './code-question';
import { McqQuestion } from './mcq-question';
import { ShortQuestion } from './short-question';

export type McqDisplayQuestion = {
  id: number;
  type: 'mcq';
  prompt: string;
  options: string[];
  correctAnswer: number;
  position: number;
};

export type ShortDisplayQuestion = {
  id: number;
  type: 'short';
  prompt: string;
  correctAnswer: string;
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

interface QuestionDisplayProps {
  question: DisplayQuestion;
  index: number;
  showAnswer?: boolean;
}

export const QuestionDisplay = ({
  question,
  index,
  showAnswer = false,
}: QuestionDisplayProps) => {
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
          selectedIndex={0}
          onSelect={() => {}}
        />
      )}
      {question.type === 'short' && (
        <ShortQuestion value={''} onChange={() => {}} />
      )}
      {question.type === 'code' && (
        <CodeQuestion value={''} onChange={() => {}} />
      )}
    </Box>
  );
};
