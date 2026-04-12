import { SegmentedControl, Stack, Text } from '@mantine/core';
import { QuestionType, useQuestionFormContext } from './question-form.context';

const TYPE_LABELS: Record<string, string> = {
  mcq: 'Multiple Choice',
  short: 'Short Answer',
  code: 'Code Snippet',
};

const TYPE_DATA = Object.values(QuestionType).map((value) => ({
  value,
  label: TYPE_LABELS[value],
}));

export const QuestionTypeSelector = ({ disabled }: { disabled?: boolean }) => {
  const form = useQuestionFormContext();

  return (
    <Stack gap={4}>
      <Text size="sm" fw={600}>
        Question Type
      </Text>
      <SegmentedControl
        data={TYPE_DATA}
        value={form.values.type}
        onChange={(value) => form.setFieldValue('type', value as QuestionType)}
        disabled={disabled}
      />
    </Stack>
  );
};
