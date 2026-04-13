import type { QuizWithQuestions } from '@/types/quiz';
import {
  Anchor,
  Badge,
  Button,
  CopyButton,
  Divider,
  Group,
  Modal,
  Paper,
  Stack,
  Text,
} from '@mantine/core';
import { useClipboard, useDisclosure } from '@mantine/hooks';
import { Link, useNavigate } from '@tanstack/react-router';
import { Check, Copy, Eye } from 'lucide-react';
import { useUpdateQuiz } from '../hooks/use-update-quiz';

type QuizDetailHeaderProps = {
  quiz: QuizWithQuestions;
};

export const QuizDetailHeader = ({ quiz }: QuizDetailHeaderProps) => {
  const navigate = useNavigate();
  const { mutate: updateQuiz, isPending: isUpdating } = useUpdateQuiz();
  const clipboard = useClipboard({ timeout: 500 });
  const [opened, { open, close }] = useDisclosure(false);

  const handlePublishQuiz = () => {
    updateQuiz(
      { quizId: quiz.id, isPublished: true },
      {
        onSuccess: () => {
          open();
        },
      },
    );
  };

  console.log(quiz);

  return (
    <>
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
          <Divider orientation="vertical" />
          <Button
            onClick={() => clipboard.copy(quiz.id.toString())}
            variant="gradient"
            color={clipboard.copied ? 'teal' : 'default'}
            size="xs"
            leftSection={
              clipboard.copied ? <Check size={14} /> : <Copy size={14} />
            }
          >
            {clipboard.copied ? 'ID Copied!' : 'Copy Quiz ID'}
          </Button>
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
            onClick={handlePublishQuiz}
          >
            Finish & Publish
          </Button>
        </Group>
      </Group>

      <Modal
        opened={opened}
        onClose={close}
        title="Quiz Published Successfully!"
        centered
      >
        <Stack gap="md">
          <Text size="sm" c="dimmed">
            Your quiz is now live and ready to be taken. Share the Quiz ID below
            with your participants.
          </Text>

          <Paper
            withBorder
            p="md"
            radius="md"
            bg="var(--surface-container, var(--mantine-color-gray-0))"
          >
            <Stack gap="xs">
              <Text fw={600} size="lg">
                {quiz.title}
              </Text>
              <Text
                size="sm"
                c="dimmed"
                fs={!quiz.description ? 'italic' : 'normal'}
              >
                {quiz.description || 'No description provided.'}
              </Text>
              <Group mt="xs">
                <Badge variant="light" color="blue">
                  {quiz.questions.length}{' '}
                  {quiz.questions.length === 1 ? 'Question' : 'Questions'}
                </Badge>
              </Group>
            </Stack>
          </Paper>

          <Group grow mt="sm">
            <CopyButton value={quiz.id.toString()} timeout={2000}>
              {({ copied, copy }) => (
                <Button
                  color={copied ? 'teal' : 'default'}
                  onClick={copy}
                  variant={copied ? 'light' : 'default'}
                  leftSection={
                    copied ? <Check size={16} /> : <Copy size={16} />
                  }
                >
                  {copied ? 'ID Copied!' : 'Copy Quiz ID'}
                </Button>
              )}
            </CopyButton>
            <Button
              onClick={() => {
                close();
                navigate({
                  to: '/builder/$quizId/preview',
                  params: { quizId: quiz.id.toString() },
                });
              }}
              leftSection={<Eye size={16} />}
            >
              Preview
            </Button>
          </Group>
        </Stack>
      </Modal>
    </>
  );
};
