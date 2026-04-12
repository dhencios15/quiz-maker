import type { Quiz } from '@/types/quiz';
import { Anchor, Badge, Button, Group, Text } from '@mantine/core';
import { Link, useNavigate } from '@tanstack/react-router';
import { Eye } from 'lucide-react';
import { useUpdateQuiz } from '../hooks/use-update-quiz';

type QuizDetailHeaderProps = {
  quiz: Quiz;
};

export const QuizDetailHeader = ({ quiz }: QuizDetailHeaderProps) => {
  const navigate = useNavigate();
  const { mutate: updateQuiz, isPending: isUpdating } = useUpdateQuiz();

  function handlePublishQuiz(quizId: number) {
    updateQuiz(
      { quizId: quiz.id, isPublished: true },
      {
        onSuccess: () =>
          navigate({
            to: '/builder/$quizId/preview',
            params: { quizId: quizId.toString() },
          }),
      },
    );
  }

  return (
    <Group
      justify="space-between"
      px={32}
      py="md"
      style={{
        borderBottom: 'none',
        background: 'var(--surface-container)',
      }}
    >
      <Group gap="xs" align="center">
        <Anchor component={Link} to="/builder" size="sm" c="dimmed">
          My Quizzes
        </Anchor>
        <Text c="dimmed" size="sm">
          /
        </Text>
        <Text size="sm" fw={600}>
          {quiz.title}
        </Text>
        <Badge
          variant="light"
          color={quiz.isPublished ? 'green' : 'gray'}
          size="sm"
        >
          {quiz.isPublished ? 'Published' : 'Draft'}
        </Badge>
      </Group>
      <Group gap="sm">
        <Button
          onClick={() =>
            navigate({
              to: '/builder/$quizId/preview',
              params: { quizId: quiz.id.toString() },
            })
          }
          variant="default"
          size="sm"
          leftSection={<Eye size={14} />}
        >
          Preview
        </Button>
        <Button
          variant="subtle"
          size="sm"
          loading={isUpdating}
          disabled={!quiz.isPublished}
          onClick={() => updateQuiz({ quizId: quiz.id, isPublished: false })}
        >
          Save as Draft
        </Button>
        <Button
          variant="filled"
          size="sm"
          loading={isUpdating}
          disabled={quiz.isPublished}
          onClick={() => handlePublishQuiz(quiz.id)}
        >
          Finish & Publish
        </Button>
      </Group>
    </Group>
  );
};
