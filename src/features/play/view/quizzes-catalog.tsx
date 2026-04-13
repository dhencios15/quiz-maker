import {
  useQuizzes,
  type SortOrder,
} from '@/features/builder/hooks/use-quizzes';
import {
  Center,
  Group,
  Loader,
  Select,
  SimpleGrid,
  Stack,
  Text,
  TextInput,
  Title,
} from '@mantine/core';
import { Search } from 'lucide-react';
import { PlayerQuizCard } from '../components/player-quiz-card';

export const QuizzesCatalog = () => {
  const {
    quizzes: filteredQuizzes,
    search,
    setSearch,
    isLoading,
    sortOrder,
    setSortOrder,
  } = useQuizzes({ initialStatusFilter: 'published' });

  if (isLoading) {
    return (
      <Center py={80}>
        <Loader />
      </Center>
    );
  }

  return (
    <Stack gap="xl">
      <Stack gap="xs">
        <Title order={1} style={{ fontFamily: 'Manrope, sans-serif' }}>
          Available Quizzes
        </Title>
        <Text c="dimmed">Discover and take a quiz.</Text>
      </Stack>

      <Group justify="space-between" align="flex-end">
        <TextInput
          placeholder="Search quizzes..."
          leftSection={<Search size={16} />}
          value={search}
          onChange={(e) => setSearch(e.currentTarget.value)}
          styles={{
            input: {
              background: 'var(--surface-container-low)',
              border: 'none',
              borderRadius: 12,
            },
          }}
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

      {filteredQuizzes.length === 0 ? (
        <Text c="dimmed" ta="center" py={80}>
          {search
            ? 'No quizzes match your search.'
            : 'No quizzes available yet.'}
        </Text>
      ) : (
        <SimpleGrid cols={{ base: 1, sm: 2, xl: 3 }}>
          {filteredQuizzes.map((quiz) => (
            <PlayerQuizCard key={quiz.id} quiz={quiz} />
          ))}
        </SimpleGrid>
      )}
    </Stack>
  );
};
