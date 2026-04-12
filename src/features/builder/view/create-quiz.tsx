import {
  Anchor,
  Button,
  Container,
  NumberInput,
  Paper,
  Stack,
  Text,
  Textarea,
  TextInput,
  Title,
} from '@mantine/core';
import { schemaResolver, useForm } from '@mantine/form';
import { Link, useNavigate } from '@tanstack/react-router';
import {
  type CreateQuizInput,
  createQuizInputSchema,
} from '../data/create-quiz';
import { useCreateQuiz } from '../hooks/use-create-quiz';

export const CreateQuiz = () => {
  const navigate = useNavigate();
  const { mutate: createQuiz, isPending } = useCreateQuiz();

  const form = useForm<CreateQuizInput>({
    mode: 'uncontrolled',
    initialValues: {
      title: '',
      description: '',
      isPublished: false,
      timeLimitSeconds: undefined,
    },
    validate: schemaResolver(createQuizInputSchema),
  });

  const handleSubmit = (values: CreateQuizInput) => {
    createQuiz(values, {
      onSuccess: (quiz) => {
        navigate({
          to: '/builder/$quizId',
          params: { quizId: String(quiz.id) },
        });
      },
    });
  };

  return (
    <Container size={600} py={80}>
      <Stack gap="xl">
        {/* Back link */}
        <Anchor component={Link} to="/builder" size="sm" c="dimmed">
          ← My Quizzes
        </Anchor>

        {/* Heading */}
        <div>
          <Title
            order={1}
            ff="Manrope, sans-serif"
            style={{ letterSpacing: '-0.02em' }}
          >
            New Quiz
          </Title>
          <Text c="dimmed" mt={4}>
            Set up the basics — you can edit everything later.
          </Text>
        </div>

        {/* Form card */}
        <Paper
          p="xl"
          radius="lg"
          style={{
            background: 'var(--surface-container-low)',
            boxShadow: '0 12px 32px -4px rgba(11, 25, 45, 0.06)',
          }}
        >
          <form onSubmit={form.onSubmit(handleSubmit)}>
            <Stack gap="lg">
              <TextInput
                label="Quiz Title"
                placeholder="e.g. JavaScript Fundamentals"
                size="md"
                required
                {...form.getInputProps('title')}
              />

              <Textarea
                label="Description"
                placeholder="What is this quiz about?"
                description="Optional — shown to players before they start."
                autosize
                minRows={3}
                size="md"
                {...form.getInputProps('description')}
              />

              <NumberInput
                label="Time Limit"
                placeholder="Leave empty for no limit"
                description="Seconds. e.g. 300 = 5 minutes."
                min={30}
                size="md"
                {...form.getInputProps('timeLimitSeconds')}
              />

              <Button
                type="submit"
                variant="filled"
                size="md"
                loading={isPending}
                mt="sm"
              >
                Create Quiz →
              </Button>
            </Stack>
          </form>
        </Paper>
      </Stack>
    </Container>
  );
};
