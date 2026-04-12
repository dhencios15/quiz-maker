import {
  ActionIcon,
  Button,
  Group,
  Stack,
  Text,
  Textarea,
  TextInput,
} from '@mantine/core';
import { Check, Plus, X } from 'lucide-react';
import { useQuestionFormContext } from './question-form.context';

export const McqFields = () => {
  const form = useQuestionFormContext();
  const options = form.values.options;

  function addOption() {
    form.insertListItem('options', '');
  }
  function removeOption(index: number) {
    form.removeListItem('options', index);
    if (form.values.correctAnswerIndex === index) {
      form.setFieldValue('correctAnswerIndex', -1);
    }
  }

  return (
    <Stack gap="md">
      <Textarea
        label="Question Prompt"
        placeholder="e.g. What does the typeof operator return for an array?"
        autosize
        minRows={2}
        {...form.getInputProps('prompt')}
      />

      <Stack gap="xs">
        <Text size="sm" fw={600}>
          Options & Correct Answer
        </Text>
        {options.map((_, i) => (
          <OptionRow key={i} index={i} onRemove={() => removeOption(i)} />
        ))}

        {form.errors.correctAnswerIndex && (
          <Text size="xs" c="red">
            {String(form.errors.correctAnswerIndex)}
          </Text>
        )}

        <Button
          variant="subtle"
          size="sm"
          onClick={addOption}
          leftSection={<Plus size={14} />}
        >
          Add Option
        </Button>
      </Stack>
    </Stack>
  );
};

const OptionRow = ({
  index,
  onRemove,
}: {
  index: number;
  onRemove: () => void;
}) => {
  const form = useQuestionFormContext();
  const options = form.values.options;
  const isCorrect = form.values.correctAnswerIndex === index; // ← fixed: boolean comparison

  return (
    <Group gap="sm" align="center">
      <ActionIcon
        variant={isCorrect ? 'filled' : 'default'}
        radius="xl"
        size="sm"
        onClick={() => form.setFieldValue('correctAnswerIndex', index)}
        aria-label="Mark as correct answer"
        color={isCorrect ? 'blue' : undefined}
      >
        {isCorrect && <Check size={10} />}
      </ActionIcon>

      <TextInput
        flex={1}
        placeholder={`Option ${index + 1}`}
        {...form.getInputProps(`options.${index}`)}
      />

      <ActionIcon
        variant="subtle"
        color="red"
        onClick={onRemove}
        disabled={options.length <= 2}
        aria-label="Remove option"
      >
        <X size={14} />
      </ActionIcon>
    </Group>
  );
};
