import { Stack, Textarea, TextInput } from '@mantine/core';
import { useQuestionFormContext } from './question-form.context';

export const ShortAnswerFields = () => {
  const form = useQuestionFormContext();
  return (
    <Stack gap="md">
      <Textarea
        label="Question Prompt"
        placeholder="e.g. What keyword declares a block-scoped variable?"
        autosize
        minRows={2}
        {...form.getInputProps('prompt')}
      />
      <TextInput
        label="Correct Answer"
        description="Exact text the player must match."
        placeholder="e.g. let"
        {...form.getInputProps('correctAnswerText')}
      />
    </Stack>
  );
};
