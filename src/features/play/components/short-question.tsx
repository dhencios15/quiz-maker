import { Textarea } from '@mantine/core';

type ShortQuestionProps = {
  value: string;
  onChange: (value: string) => void;
};

export const ShortQuestion = ({ value, onChange }: ShortQuestionProps) => {
  return (
    <Textarea
      value={value}
      onChange={(e) => onChange(e.target.value)}
      placeholder="Type your answer here..."
      autosize
      minRows={3}
      p={16}
      radius="lg"
      size="lg"
    />
  );
};
