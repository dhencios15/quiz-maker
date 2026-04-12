import type { QuizWithQuestions } from '@/types/quiz';
import {
  Button,
  NumberInput,
  Paper,
  Stack,
  Text,
  Textarea,
  TextInput,
  Title,
} from '@mantine/core';
import { useForm } from '@mantine/form';
import { notifications } from '@mantine/notifications';
import { useUpdateQuiz } from '../hooks/use-update-quiz';

type QuizSettingsFormValues = {
  title: string;
  description: string;
  timeLimitSeconds: number | undefined;
};

type QuizSettingsFormProps = {
  quiz: QuizWithQuestions;
};

export const QuizDetailForm = ({ quiz }: QuizSettingsFormProps) => {
  const { mutate: updateQuiz, isPending } = useUpdateQuiz();

  const form = useForm<QuizSettingsFormValues>({
    mode: 'uncontrolled',
    initialValues: {
      title: quiz.title,
      description: quiz.description,
      timeLimitSeconds: quiz.timeLimitSeconds,
    },
    validate: {
      title: (value: string) =>
        value.trim().length > 0 ? null : 'Title is required',
    },
  });

  const handleSubmit = (values: QuizSettingsFormValues) => {
    updateQuiz(
      { quizId: quiz.id, ...values },
      {
        onSuccess: () => {
          notifications.show({
            title: 'Quiz updated successfully',
            message: 'Your quiz has been updated successfully.',
            color: 'green',
            position: 'top-right',
          });
        },
      },
    );
  };

  return (
    <Paper
      p="xl"
      radius="lg"
      style={{
        background: 'var(--surface-container-low)',
        boxShadow: '0 12px 32px -4px rgba(11,25,45,0.06)',
      }}
    >
      <Stack gap="lg">
        <Stack gap={4}>
          <Title
            order={3}
            ff="Manrope, sans-serif"
            style={{ letterSpacing: '-0.01em' }}
          >
            Quiz Settings
          </Title>
          <Text size="sm" c="dimmed">
            Update quiz metadata independently from question editing.
          </Text>
        </Stack>
        <form onSubmit={form.onSubmit(handleSubmit)}>
          <Stack gap="lg">
            <TextInput
              label="Quiz Title"
              placeholder="e.g. JavaScript Fundamentals"
              required
              {...form.getInputProps('title')}
            />
            <Textarea
              label="Description"
              placeholder="What is this quiz about?"
              description="Shown to players before they start."
              autosize
              minRows={3}
              {...form.getInputProps('description')}
            />
            <NumberInput
              label="Time Limit"
              placeholder="Leave empty for no limit"
              description="Seconds. e.g. 300 = 5 minutes."
              min={30}
              {...form.getInputProps('timeLimitSeconds')}
            />
            <Button type="submit" loading={isPending}>
              Save Quiz Details
            </Button>
          </Stack>
        </form>
      </Stack>
    </Paper>
  );
};
