import { QuestionDisplay } from '@/features/play';
import {
  Badge,
  Box,
  Button,
  Center,
  Group,
  Progress,
  Text,
  Title,
} from '@mantine/core';
import { useSuspenseQuery } from '@tanstack/react-query';
import { Link } from '@tanstack/react-router';
import { ArrowLeft, ArrowRight, Eye } from 'lucide-react';
import { useState } from 'react';
import { quizQueryOptions } from '../queries/quiz.query';

type QuizPreviewProps = {
  quizId: string;
};

export const QuizPreview = ({ quizId }: QuizPreviewProps) => {
  const { data: quiz } = useSuspenseQuery(quizQueryOptions(Number(quizId)));
  const [currentIndex, setCurrentIndex] = useState(0);

  const questions = [...quiz.questions].sort((a, b) => a.position - b.position);
  const total = questions.length;

  if (total === 0) {
    return (
      <Center h="100vh">
        <Text c="dimmed">No questions yet — go back and add some.</Text>
      </Center>
    );
  }

  const question = questions[currentIndex];
  const isFirst = currentIndex === 0;
  const isLast = currentIndex === total - 1;
  const progress = ((currentIndex + 1) / total) * 100;

  return (
    <Box
      style={{
        minHeight: '100vh',
        display: 'flex',
        flexDirection: 'column',
        background: 'var(--surface)',
      }}
    >
      {/* ── Sticky header ── */}
      <Box
        component="header"
        style={{
          position: 'sticky',
          top: 0,
          zIndex: 100,
          background: 'var(--surface-container-lowest)',
          boxShadow: '0 1px 0 var(--surface-container-highest)',
        }}
      >
        <Group
          px="xl"
          py="md"
          justify="space-between"
          maw={1280}
          mx="auto"
          w="100%"
        >
          <Group gap="md">
            <Group gap={6}>
              <Eye size={16} color="var(--primary)" />
              <Text
                fw={700}
                size="sm"
                style={{
                  fontFamily: 'Manrope, sans-serif',
                  color: 'var(--primary)',
                }}
              >
                Preview Mode
              </Text>
            </Group>
            <Box
              style={{
                width: 1,
                height: 20,
                background: 'var(--surface-container-highest)',
              }}
            />
            <Text size="sm" c="dimmed" fw={600}>
              Question {currentIndex + 1} of {total}
            </Text>
          </Group>

          <Group gap="sm">
            <Title
              order={5}
              style={{ fontFamily: 'Manrope, sans-serif' }}
              lineClamp={1}
            >
              {quiz.title}
            </Title>
            <Badge
              variant="light"
              color={quiz.isPublished ? 'green' : 'gray'}
              radius="xl"
            >
              {quiz.isPublished ? 'Published' : 'Draft'}
            </Badge>
          </Group>
        </Group>
      </Box>

      {/* ── Progress bar ── */}
      <Progress
        value={progress}
        size={4}
        radius={0}
        styles={{ root: { background: 'var(--surface-container-high)' } }}
      />

      {/* ── Main content ── */}
      <Box
        component="main"
        style={{
          flex: 1,
          padding: '48px 24px 120px',
        }}
      >
        <Box style={{ maxWidth: 720, margin: '0 auto' }}>
          {/* Question card */}
          <Box
            style={{
              background: 'var(--surface-container-lowest)',
              borderRadius: 20,
              padding: '48px',
              boxShadow: '0 12px 32px -4px rgba(11, 25, 45, 0.06)',
            }}
          >
            <QuestionDisplay
              question={question}
              index={currentIndex}
              showAnswer
            />
          </Box>

          {/* Creator hint */}
          <Text
            size="xs"
            c="dimmed"
            ta="center"
            mt="md"
            style={{ fontStyle: 'italic' }}
          >
            Correct answers are highlighted — only visible to you as the quiz
            creator.
          </Text>
        </Box>
      </Box>

      {/* ── Fixed footer nav ── */}
      <Box
        component="nav"
        style={{
          position: 'fixed',
          bottom: 0,
          left: 0,
          right: 0,
          padding: '20px 32px',
          background: 'var(--surface-container-lowest)',
          boxShadow: '0 -12px 32px -4px rgba(11, 25, 45, 0.06)',
          borderTopLeftRadius: 16,
          borderTopRightRadius: 16,
          zIndex: 100,
        }}
      >
        <Group justify="space-between" maw={1280} mx="auto">
          {/* Previous */}
          <Button
            variant="default"
            leftSection={<ArrowLeft size={16} />}
            disabled={isFirst}
            onClick={() => setCurrentIndex((i) => i - 1)}
            styles={{
              root: {
                background: 'var(--surface-container-high)',
                border: 'none',
                borderRadius: 12,
                height: 48,
                paddingInline: 32,
              },
            }}
          >
            Previous
          </Button>

          {/* Dot indicators (desktop only) */}
          <Group gap={6} visibleFrom="md">
            {questions.map((_, i) => (
              <Box
                key={i}
                style={{
                  width: i === currentIndex ? 24 : 8,
                  height: 8,
                  borderRadius: 999,
                  background:
                    i === currentIndex
                      ? 'var(--primary)'
                      : 'var(--surface-container-highest)',
                  transition: 'width 200ms ease, background 200ms ease',
                }}
              />
            ))}
          </Group>

          {/* Next / Back to My Quizzes */}
          {isLast ? (
            <Link to="/builder" style={{ textDecoration: 'none' }}>
              <Button
                variant="filled"
                styles={{
                  root: {
                    borderRadius: 12,
                    height: 48,
                    paddingInline: 32,
                    background:
                      'linear-gradient(135deg, #0044b8 0%, #095ae9 100%)',
                  },
                }}
              >
                Back to My Quizzes
              </Button>
            </Link>
          ) : (
            <Button
              variant="filled"
              rightSection={<ArrowRight size={16} />}
              onClick={() => setCurrentIndex((i) => i + 1)}
              styles={{
                root: {
                  borderRadius: 12,
                  height: 48,
                  paddingInline: 32,
                  background:
                    'linear-gradient(135deg, #0044b8 0%, #095ae9 100%)',
                },
              }}
            >
              Next
            </Button>
          )}
        </Group>
      </Box>
    </Box>
  );
};
