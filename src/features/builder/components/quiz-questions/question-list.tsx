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
import { modals } from '@mantine/modals';
import { BookOpen, ChevronDown, ChevronUp, Trash2, X } from 'lucide-react';
import { useDeleteQuestion } from '../../hooks/use-delete-question';
import { useQuestionListOrdering } from '../../hooks/use-question-list-ordering';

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
  const { mutate: deleteQuestion, isPending: isDeleting } = useDeleteQuestion();
  const { sortedQuestions, moveQuestionUp, moveQuestionDown, isReordering } =
    useQuestionListOrdering({
      questions,
    });
  const isActionPending = isDeleting || isReordering;
  const handleDeleteQuestion = (question: Question) => {
    modals.openConfirmModal({
      title: 'Delete this question?',
      centered: true,
      labels: { confirm: 'Delete', cancel: 'Cancel' },
      confirmProps: { color: 'red' },
      children: (
        <Text size="sm">
          This action permanently removes this question and cannot be undone.
          Please confirm to continue.
        </Text>
      ),
      onConfirm: () => {
        deleteQuestion(question.id);
      },
    });
  };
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
      {sortedQuestions.length > 0 &&
        sortedQuestions.map((question, index) => (
          <QuestionItems
            key={question.id}
            question={question}
            displayIndex={index}
            totalQuestions={sortedQuestions.length}
            isEditing={editingId === question.id}
            isActionPending={isActionPending}
            onEdit={() => onEdit(question)}
            onEditCancel={onEditCancel}
            onMoveUp={() => {
              void moveQuestionUp(question.id);
            }}
            onMoveDown={() => {
              void moveQuestionDown(question.id);
            }}
            onDelete={() => handleDeleteQuestion(question)}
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
  totalQuestions: number;
  isEditing: boolean;
  isActionPending: boolean;
  onEdit: () => void;
  onEditCancel: () => void;
  onMoveUp: () => void;
  onMoveDown: () => void;
  onDelete: () => void;
};

const QuestionItems = ({
  question,
  displayIndex,
  totalQuestions,
  isEditing,
  isActionPending,
  onEdit,
  onEditCancel,
  onMoveUp,
  onMoveDown,
  onDelete,
}: QuestionItemsProps) => {
  const isFirstQuestion = displayIndex === 0;
  const isLastQuestion = displayIndex === totalQuestions - 1;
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
          <Stack gap={2} align="center">
            <ActionIcon
              variant="subtle"
              size="xs"
              aria-label={`Move question ${displayIndex + 1} up`}
              disabled={isFirstQuestion || isActionPending}
              onClick={(event) => {
                event.stopPropagation();
                onMoveUp();
              }}
            >
              <ChevronUp size={12} />
            </ActionIcon>
            <Text
              size="xs"
              c="dimmed"
              fw={700}
              style={{ minWidth: 16, textAlign: 'center' }}
            >
              {displayIndex + 1}
            </Text>
            <ActionIcon
              variant="subtle"
              size="xs"
              aria-label={`Move question ${displayIndex + 1} down`}
              disabled={isLastQuestion || isActionPending}
              onClick={(event) => {
                event.stopPropagation();
                onMoveDown();
              }}
            >
              <ChevronDown size={12} />
            </ActionIcon>
          </Stack>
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
          {isEditing ? (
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
          ) : (
            <ActionIcon
              variant="subtle"
              color="red"
              size="sm"
              disabled={isActionPending}
              onClick={(event) => {
                event.stopPropagation();
                onDelete();
              }}
              aria-label="Delete question"
            >
              <Trash2 size={14} />
            </ActionIcon>
          )}
        </Group>
      </Group>
    </Paper>
  );
};
