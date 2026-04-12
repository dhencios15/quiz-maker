import { Box, Text, Textarea } from '@mantine/core';
import { CircleCheck } from 'lucide-react';

type ShortQuestionProps = {
  value: string;
  onChange: (value: string) => void;
  showAnswer?: boolean;
  correctAnswer?: string;
};

export const ShortQuestion = ({
  value,
  onChange,
  showAnswer = false,
  correctAnswer,
}: ShortQuestionProps) => {
  return (
    <Box>
      <Textarea
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder="Type your answer here..."
        autosize
        minRows={3}
        p={16}
        radius="lg"
        size="lg"
        readOnly={showAnswer}
      />
      {showAnswer && correctAnswer && (
        <Box
          mt="md"
          p="md"
          style={{
            background: 'var(--mantine-color-green-0)',
            borderRadius: 12,
            border: '1px solid var(--mantine-color-green-3)',
            display: 'flex',
            alignItems: 'flex-start',
            gap: 10,
          }}
        >
          <CircleCheck
            size={18}
            color="var(--mantine-color-green-6)"
            style={{ marginTop: 2, flexShrink: 0 }}
          />
          <Box>
            <Text size="xs" fw={700} c="green.8" tt="uppercase" mb={4}>
              Expected Answer
            </Text>
            <Text size="sm" c="green.9">
              {correctAnswer}
            </Text>
          </Box>
        </Box>
      )}
    </Box>
  );
};
