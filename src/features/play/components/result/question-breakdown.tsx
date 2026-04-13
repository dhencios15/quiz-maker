import type { Attempt } from '@/types/attempt';
import type { Result } from '@/types/result';
import { Badge, Box, Divider, Group, Stack, Text } from '@mantine/core';
import { CheckCircle2, Clock, XCircle } from 'lucide-react';
import {
  formatExpectedAnswer,
  formatUserAnswer,
} from '../../utils/format-answer';
import { CodeAnswer } from './code-answer';

type QuestionBreakdownProps = {
  result: Result;
  attempt: Attempt;
  answers: Record<number, string>;
};

export const QuestionBreakdown = ({
  result,
  attempt,
  answers,
}: QuestionBreakdownProps) => {
  return (
    <Box
      style={{
        background: 'var(--surface-container-lowest)',
        borderRadius: 16,
        padding: '24px',
        boxShadow: '0 4px 12px -2px rgba(11, 25, 45, 0.04)',
      }}
    >
      <Text
        size="sm"
        fw={700}
        tt="uppercase"
        mb="md"
        style={{ letterSpacing: '0.08em' }}
        c="dimmed"
      >
        Question Breakdown
      </Text>
      <Stack gap={0}>
        {result.details.map((detail, i) => {
          const question = attempt.quiz.questions.find(
            (q) => q.id === detail.questionId,
          );

          const isCodeQuestion = question?.type === 'code';
          const userRawAnswer = answers[detail.questionId];
          const userAnswerText = question
            ? formatUserAnswer(question, userRawAnswer)
            : null;
          const hasAnswer = userAnswerText !== null;
          const expectedText =
            question && !detail.correct
              ? formatExpectedAnswer(question, detail.expected)
              : null;

          return (
            <Box key={detail.questionId}>
              {i > 0 && <Divider />}
              <Group
                pt="sm"
                pb={hasAnswer ? 'xs' : 'sm'}
                justify="space-between"
                wrap="nowrap"
              >
                <Group gap="sm" wrap="nowrap" style={{ minWidth: 0 }}>
                  {isCodeQuestion ? (
                    <Clock
                      size={20}
                      color="var(--mantine-color-yellow-6)"
                      style={{ flexShrink: 0 }}
                    />
                  ) : detail.correct ? (
                    <CheckCircle2
                      size={20}
                      color="var(--mantine-color-green-6)"
                      style={{ flexShrink: 0 }}
                    />
                  ) : (
                    <XCircle
                      size={20}
                      color="var(--mantine-color-red-6)"
                      style={{ flexShrink: 0 }}
                    />
                  )}
                  <Text size="sm" lineClamp={1}>
                    Q{i + 1}.{' '}
                    {question?.prompt ?? `Question ${detail.questionId}`}
                  </Text>
                </Group>
                <Badge
                  size="sm"
                  variant="light"
                  color={
                    isCodeQuestion ? 'yellow' : detail.correct ? 'green' : 'red'
                  }
                  style={{ flexShrink: 0 }}
                >
                  {isCodeQuestion
                    ? 'Pending Review'
                    : detail.correct
                      ? 'Correct'
                      : 'Incorrect'}
                </Badge>
              </Group>

              {/* Answer detail tier */}
              <Box
                pb="sm"
                pl={28}
                style={{
                  display: 'flex',
                  flexDirection: 'column',
                  gap: 6,
                }}
              >
                {isCodeQuestion ? (
                  <>
                    {hasAnswer ? (
                      <CodeAnswer code={userRawAnswer ?? ''} />
                    ) : (
                      <Text size="xs" c="dimmed" fs="italic">
                        No answer submitted
                      </Text>
                    )}
                    <Text size="xs" c="yellow.7">
                      Awaiting manual review by your instructor.
                    </Text>
                  </>
                ) : (
                  <>
                    <Group gap="xs" align="flex-start">
                      <Text
                        size="xs"
                        c="dimmed"
                        style={{ whiteSpace: 'nowrap', paddingTop: 1 }}
                      >
                        Your answer:
                      </Text>
                      {hasAnswer ? (
                        <Text
                          size="xs"
                          fw={500}
                          c={detail.correct ? 'green.7' : 'red.7'}
                          style={{ wordBreak: 'break-word' }}
                        >
                          {userAnswerText}
                        </Text>
                      ) : (
                        <Text size="xs" c="dimmed" fs="italic">
                          No answer submitted
                        </Text>
                      )}
                    </Group>
                    {expectedText && (
                      <Group gap="xs" align="flex-start">
                        <Text
                          size="xs"
                          c="dimmed"
                          style={{ whiteSpace: 'nowrap', paddingTop: 1 }}
                        >
                          Correct answer:
                        </Text>
                        <Text
                          size="xs"
                          fw={500}
                          c="green.7"
                          style={{ wordBreak: 'break-word' }}
                        >
                          {expectedText}
                        </Text>
                      </Group>
                    )}
                  </>
                )}
              </Box>
            </Box>
          );
        })}
      </Stack>
    </Box>
  );
};
