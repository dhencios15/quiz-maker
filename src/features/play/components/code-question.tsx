import { Box, Text, Textarea } from '@mantine/core';
import { Info } from 'lucide-react';

type CodeQuestionProps = {
  value: string;
  onChange: (value: string) => void;
  showAnswer?: boolean;
};

export const CodeQuestion = ({
  value,
  onChange,
  showAnswer = false,
}: CodeQuestionProps) => {
  return (
    <Box>
      <Textarea
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder="// Write your code here..."
        autosize
        minRows={3}
        p={16}
        radius="lg"
        size="lg"
        readOnly={showAnswer}
        description={
          showAnswer
            ? undefined
            : 'Open-ended response — your answer will be reviewed by the quiz creator.'
        }
      />
      {showAnswer && (
        <Box
          mt="md"
          p="md"
          style={{
            background: 'var(--mantine-color-blue-0)',
            borderRadius: 12,
            border: '1px solid var(--mantine-color-blue-2)',
            display: 'flex',
            alignItems: 'center',
            gap: 10,
          }}
        >
          <Info
            size={16}
            color="var(--mantine-color-blue-6)"
            style={{ flexShrink: 0 }}
          />
          <Text size="sm" c="blue.7">
            Open-ended — no fixed correct answer.
          </Text>
        </Box>
      )}
    </Box>
  );
};
