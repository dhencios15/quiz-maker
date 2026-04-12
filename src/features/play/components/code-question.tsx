import { Textarea } from '@mantine/core';

type CodeQuestionProps = {
  value: string;
  onChange: (value: string) => void;
};

export const CodeQuestion = ({ value, onChange }: CodeQuestionProps) => {
  return (
    <Textarea
      value={value}
      onChange={(e) => onChange(e.target.value)}
      placeholder="// Write your code here..."
      autosize
      minRows={3}
      p={16}
      radius="lg"
      size="lg"
      description="Open-ended response — your answer will be reviewed by the quiz creator."
    />
  );
};
