import { Stack, Textarea } from '@mantine/core';
import { useQuestionFormContext } from './question-form.context';

export const CodeFields = () => {
  const form = useQuestionFormContext();
  return (
    <Stack gap="md">
      <Textarea
        label="Question Prompt"
        description="Describe the coding task. Players will write their answer as code."
        placeholder="e.g. Write a function that reverses a string using recursion."
        autosize
        minRows={3}
        {...form.getInputProps('prompt')}
      />
    </Stack>
  );
};
