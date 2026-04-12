import type { Question } from '@/types/quiz';
import { Grid, Paper, Stack, Text, Title } from '@mantine/core';
import { useState } from 'react';
import { QuestionForm } from './question-form';
import { QuestionList } from './question-list';

type QuizQuestionsProps = {
  quizId: number;
  questions: Question[];
};

export const QuizQuestions = ({ quizId, questions }: QuizQuestionsProps) => {
  const [editingQuestion, setEditingQuestion] = useState<Question | null>(null);

  return (
    <Grid p={32} style={{ maxWidth: 1200, margin: '0 auto', width: '100%' }}>
      <Grid.Col span={{ base: 12, md: 7 }}>
        <Paper
          p="xl"
          radius="lg"
          style={{
            background: 'var(--surface-container-low)',
            boxShadow: '0 12px 32px -4px rgba(11,25,45,0.06)',
          }}
        >
          <Stack gap="xs" mb="lg">
            <Title
              order={3}
              ff="Manrope, sans-serif"
              style={{ letterSpacing: '-0.01em' }}
            >
              {editingQuestion ? 'Edit Question' : 'Question Creator'}
            </Title>
            <Text size="sm" c="dimmed">
              {editingQuestion
                ? 'Modify the question below, then save.'
                : 'Add a new dimension to your quiz.'}
            </Text>
          </Stack>
          <QuestionForm
            key={editingQuestion?.id ?? 'new'}
            quizId={quizId}
            editingQuestion={editingQuestion}
            onSaved={() => setEditingQuestion(null)}
          />
        </Paper>
      </Grid.Col>
      <Grid.Col span={{ base: 12, md: 5 }}>
        <QuestionList
          questions={questions}
          editingId={editingQuestion?.id ?? null}
          onEdit={(question: Question) => setEditingQuestion(question)}
          onEditCancel={() => setEditingQuestion(null)}
        />
      </Grid.Col>
    </Grid>
  );
};
