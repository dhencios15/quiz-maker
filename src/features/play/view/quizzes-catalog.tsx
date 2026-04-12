import { quizzesQueryOptions } from '@/features/builder/queries/quizzes.query';
import { SimpleGrid, Stack, Text, TextInput, Title } from '@mantine/core';
import { useSuspenseQuery } from '@tanstack/react-query';
import { Search } from 'lucide-react';
import { useState } from 'react';
import { PlayerQuizCard } from '../components/player-quiz-card';

export const QuizzesCatalog = () => {
  const { data: quizzes } = useSuspenseQuery(quizzesQueryOptions);
  const [search, setSearch] = useState('');

  const publishedQuizzes = quizzes.filter((q) => q.isPublished);
  const filteredQuizzes = publishedQuizzes.filter((q) =>
    q.title.toLowerCase().includes(search.toLowerCase()),
  );
  return (
    <Stack gap="xl">
      <Stack gap="xs">
        <Title order={1} style={{ fontFamily: 'Manrope, sans-serif' }}>
          Available Quizzes
        </Title>
        <Text c="dimmed">Discover and take a quiz.</Text>
      </Stack>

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

      {filteredQuizzes.length === 0 ? (
        <Text c="dimmed" ta="center" py={80}>
          {publishedQuizzes.length === 0
            ? 'No quizzes available yet.'
            : 'No quizzes match your search.'}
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
