import {
  Anchor,
  Badge,
  Box,
  Button,
  Stack,
  Text,
  TextInput,
  Title,
} from '@mantine/core';
import { Link, useNavigate } from '@tanstack/react-router';
import { PlayCircle, Rocket } from 'lucide-react';
import { useState } from 'react';

export const PlayerCard = () => {
  const [quizId, setQuizId] = useState('');
  const navigate = useNavigate();

  function handleStart() {
    const id = quizId.trim();
    if (!id) return;
    navigate({ to: '/play/$quizId', params: { quizId: id } });
  }

  return (
    <Box
      w="100%"
      maw={592}
      p={56}
      mih={480}
      mx="auto"
      style={{
        borderRadius: 'var(--mantine-radius-lg)',
        background: 'linear-gradient(135deg, #0044b8 0%, #095ae9 100%)',
        boxShadow: 'var(--mantine-shadow-md)',
      }}
    >
      <Stack gap="xl" maw={480}>
        <Badge
          variant="outline"
          leftSection={<Rocket size={11} />}
          style={{
            borderColor: 'rgba(255,255,255,0.35)',
            color: 'white',
            width: 'fit-content',
          }}
        >
          Player Zone
        </Badge>

        <Stack gap="xs">
          <Title
            order={1}
            c="white"
            ff="Manrope, sans-serif"
            style={{ letterSpacing: '-0.02em' }}
          >
            Got a Quiz Code?
          </Title>
          <Text c="white" opacity={0.72} size="md" lh={1.6}>
            Enter a Quiz Code to start your assessment session.
          </Text>
        </Stack>

        <Stack gap="sm">
          <TextInput
            label="QUIZ CODE"
            placeholder="e.g. 3"
            type="number"
            size="lg"
            value={quizId}
            onChange={(e) => setQuizId(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && handleStart()}
            styles={{
              label: {
                color: 'rgba(255,255,255,0.75)',
                fontSize: '0.7rem',
                fontWeight: 700,
                textTransform: 'uppercase',
                letterSpacing: '0.08em',
              },
              input: {
                backgroundColor: 'rgba(255,255,255,0.12)',
                border: 'none',
                color: 'white',
              },
            }}
          />

          <Button
            variant="white"
            size="lg"
            fullWidth
            rightSection={<PlayCircle size={18} />}
            onClick={handleStart}
            style={{ fontWeight: 700 }}
          >
            Start Quiz
          </Button>

          <Anchor
            component={Link}
            to="/play"
            ta="center"
            size="sm"
            style={{
              color: 'rgba(255,255,255,0.6)',
              display: 'block',
              marginTop: 8,
            }}
          >
            Browse all published quizzes →
          </Anchor>
        </Stack>
      </Stack>
    </Box>
  );
};
