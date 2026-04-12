import {
  Box,
  Button,
  Center,
  Group,
  SegmentedControl,
  Select,
  SimpleGrid,
  Skeleton,
  Stack,
  Text,
  Title,
} from '@mantine/core';
import { Link } from '@tanstack/react-router';
import { BookOpen, PlusCircle } from 'lucide-react';
import {
  useQuizzes,
  type SortOrder,
  type StatusFilter,
} from '../hooks/use-quizzes';

export const QuizLibrary = () => {
  const {
    quizzes,
    isLoading,
    statusFilter,
    setStatusFilter,
    sortOrder,
    setSortOrder,
  } = useQuizzes();

  return (
    <Stack gap="xl">
      {/* Header */}
      <Group justify="space-between" align="flex-end">
        <div>
          <Title
            order={1}
            ff="Manrope, sans-serif"
            style={{ letterSpacing: '-0.02em' }}
          >
            My Quizzes
          </Title>
          <Text c="dimmed" size="sm" mt={4}>
            Manage your educational architecture. From quick drafts to published
            assessments.
          </Text>
        </div>
        <Button
          variant="filled"
          leftSection={<PlusCircle size={16} />}
          component={Link}
          to="/builder/new"
        >
          Create New Quiz
        </Button>
      </Group>

      {/* Controls */}
      <Group justify="space-between">
        <SegmentedControl
          value={statusFilter}
          onChange={(v) => setStatusFilter(v as StatusFilter)}
          data={[
            { label: 'All', value: 'all' },
            { label: 'Published', value: 'published' },
            { label: 'Draft', value: 'draft' },
          ]}
        />
        <Select
          value={sortOrder}
          onChange={(v) => setSortOrder((v ?? 'newest') as SortOrder)}
          data={[
            { label: 'Newest first', value: 'newest' },
            { label: 'Oldest first', value: 'oldest' },
            { label: 'A → Z', value: 'title' },
          ]}
          w={160}
        />
      </Group>

      {/* Grid */}
      {isLoading ? (
        <SimpleGrid cols={{ base: 1, sm: 2, xl: 3 }} spacing="xl">
          {Array.from({ length: 6 }).map((_, i) => (
            <Skeleton key={i} height={200} radius="lg" />
          ))}
        </SimpleGrid>
      ) : quizzes.length === 0 ? (
        <Center py={80}>
          <Stack align="center" gap="md">
            <Box
              style={{
                width: 64,
                height: 64,
                borderRadius: 16,
                background: 'rgba(0, 68, 184, 0.08)',
                display: 'grid',
                placeItems: 'center',
              }}
            >
              <BookOpen size={28} color="var(--primary)" />
            </Box>
            <Stack align="center" gap={4}>
              <Text fw={700} ff="Manrope, sans-serif" size="lg">
                {statusFilter === 'all'
                  ? 'No quizzes yet'
                  : `No ${statusFilter} quizzes`}
              </Text>
              <Text c="dimmed" size="sm">
                {statusFilter === 'all'
                  ? 'Create your first quiz to get started.'
                  : 'Try switching the filter above.'}
              </Text>
            </Stack>
            {statusFilter === 'all' && (
              <Button
                variant="filled"
                leftSection={<PlusCircle size={16} />}
                component={Link}
                to="/builder/new"
                mt="xs"
              >
                Create First Quiz
              </Button>
            )}
          </Stack>
        </Center>
      ) : (
        <SimpleGrid cols={{ base: 1, sm: 2, xl: 3 }} spacing="xl">
          {quizzes.map((quiz) => (
            <div key={quiz.id}>{quiz.title}</div>
            //   <QuizCard key={quiz.id} quiz={quiz} />
          ))}
        </SimpleGrid>
      )}
    </Stack>
  );
};
