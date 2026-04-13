import { Button, Center, Stack, Text, Title } from '@mantine/core';
import { Link } from '@tanstack/react-router';
import { ArrowLeft } from 'lucide-react';

export const NoResultFound = ({ quizId }: { quizId: string }) => {
  return (
    <Center h={400}>
      <Stack align="center" gap="md">
        <Title order={3} style={{ fontFamily: 'Manrope, sans-serif' }}>
          Session expired
        </Title>
        <Text c="dimmed">No results found. Your session may have expired.</Text>
        <Link
          to="/play/$quizId"
          params={{ quizId }}
          style={{ textDecoration: 'none' }}
        >
          <Button variant="default" leftSection={<ArrowLeft size={16} />}>
            Back to Quiz
          </Button>
        </Link>
      </Stack>
    </Center>
  );
};
