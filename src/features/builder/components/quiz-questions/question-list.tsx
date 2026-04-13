import type { Question } from '@/types/quiz';
import {
  ActionIcon,
  Badge,
  Group,
  Paper,
  Stack,
  Text,
  ThemeIcon,
  Title,
} from '@mantine/core';
import { BookOpen, X } from 'lucide-react';

const TYPE_COLORS = { mcq: 'blue', short: 'teal', code: 'violet' } as const;
const TYPE_LABELS = { mcq: 'MCQ', short: 'Short', code: 'Code' } as const;

type QuestionListProps = {
  questions: Question[];
  editingId: number | null;
  onEdit: (question: Question) => void;
  onEditCancel: () => void;
};

export const QuestionList = ({
  questions,
  editingId,
  onEdit,
  onEditCancel,
}: QuestionListProps) => {
  return (
    <Stack gap="md">
      {/* Header */}
      <Group justify="space-between" align="center">
        <Title order={4} ff="Manrope, sans-serif">
          Current Questions
        </Title>
        <Badge variant="light" color="blue">
          {questions.length} Total
        </Badge>
      </Group>

      {/* Empty state */}
      {questions.length === 0 && (
        <Paper
          p="xl"
          radius="lg"
          ta="center"
          style={{ background: 'var(--surface-container-low)' }}
        >
          <ThemeIcon size={40} variant="light" color="gray" radius="xl" mb="sm">
            <BookOpen size={20} />
          </ThemeIcon>
          <Text fw={600} size="sm">
            No questions yet
          </Text>
          <Text size="xs" c="dimmed" mt={4}>
            Add your first question using the creator.
          </Text>
        </Paper>
      )}

      {/* Question items */}
      {questions.length > 0 &&
        questions.map((question, index) => (
          <QuestionItems
            key={question.id}
            question={question}
            displayIndex={index}
            isEditing={editingId === question.id}
            onEdit={() => onEdit(question)}
            onEditCancel={onEditCancel}
          />
        ))}

      {/* More is Better nudge */}
      {questions.length > 0 && questions.length < 5 && (
        <Paper
          p="md"
          radius="lg"
          ta="center"
          style={{ background: 'var(--surface-container-low)', opacity: 0.7 }}
        >
          <Text size="xs" c="dimmed" fw={600}>
            More is Better
          </Text>
          <Text size="xs" c="dimmed">
            We recommend at least 5 questions for a balanced quiz.
          </Text>
        </Paper>
      )}
    </Stack>
  );
};

type QuestionItemsProps = {
  question: Question;
  displayIndex: number;
  isEditing: boolean;
  onEdit: () => void;
  onEditCancel: () => void;
};

const QuestionItems = ({
  question,
  displayIndex,
  isEditing,
  onEdit,
  onEditCancel,
}: QuestionItemsProps) => {
  const questionItemStyles = isEditing
    ? {
        borderColor: 'var(--mantine-color-blue-6)',
        boxShadow: '0 0 0 1px var(--mantine-color-blue-6)',
        background: 'var(--surface-container-low)',
        cursor: 'pointer',
      }
    : {
        borderColor: 'var(--mantine-color-gray-3)',
        background: 'var(--surface-container-low)',
        cursor: 'pointer',
      };
  return (
    <Paper
      p="md"
      radius="lg"
      withBorder
      key={question.id}
      onClick={onEdit}
      style={questionItemStyles}
    >
      <Group justify="space-between" align="flex-start" wrap="nowrap">
        {/* Number + content */}
        <Group gap="sm" align="flex-start" style={{ flex: 1, minWidth: 0 }}>
          <Text
            size="xs"
            c="dimmed"
            fw={700}
            style={{ minWidth: 16, textAlign: 'center', paddingTop: 2 }}
          >
            {displayIndex + 1}
          </Text>
          <Stack gap={4} style={{ flex: 1, minWidth: 0 }}>
            <Group gap="xs">
              <Badge
                size="xs"
                variant="light"
                color={TYPE_COLORS[question.type]}
              >
                {TYPE_LABELS[question.type]}
              </Badge>
            </Group>
            <Text size="sm" lineClamp={2} style={{ wordBreak: 'break-word' }}>
              {question.prompt}
            </Text>
          </Stack>
        </Group>

        {/* Actions */}
        <Group gap={4} style={{ flexShrink: 0 }}>
          {isEditing && (
            <ActionIcon
              variant="subtle"
              color="gray"
              size="sm"
              onClick={(event) => {
                event.stopPropagation();
                onEditCancel();
              }}
              aria-label="Cancel editing"
            >
              <X size={14} />
            </ActionIcon>
          )}
        </Group>
      </Group>
    </Paper>
  );
};
