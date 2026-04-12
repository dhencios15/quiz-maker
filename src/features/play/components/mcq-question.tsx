import { Box, Stack, Text, ThemeIcon } from '@mantine/core';
import { Check } from 'lucide-react';

const OPTION_LABELS = ['A', 'B', 'C', 'D', 'E', 'F'] as const;

type McqPlayerQuestion = {
  id: number;
  type: 'mcq';
  prompt: string;
  options: string[];
  position: number;
};

type McqQuestionProps = {
  question: McqPlayerQuestion;
  selectedIndex: number | null;
  onSelect: (index: number) => void;
  showAnswer?: boolean;
  correctAnswer?: number;
};

export const McqQuestion = ({
  question,
  selectedIndex,
  onSelect,
  showAnswer = false,
  correctAnswer,
}: McqQuestionProps) => {
  return (
    <Stack gap="sm">
      {question.options.map((option, i) => {
        const isSelected = i === selectedIndex;
        const isCorrect = showAnswer && i === correctAnswer;
        const label = OPTION_LABELS[i] ?? String(i + 1);

        const optionStyle = isCorrect
          ? {
              background: 'var(--mantine-color-green-0)',
              outline: '2px solid var(--mantine-color-green-6)',
            }
          : isSelected
            ? {
                background: 'var(--mantine-color-blue-1)',
                outline: '2px solid var(--primary)',
              }
            : {
                background: 'var(--surface-container-low)',
                outline: '2px solid transparent',
              };

        const iconColor = isCorrect ? 'green' : isSelected ? 'blue' : 'gray';
        const iconVariant = isCorrect || isSelected ? 'filled' : 'light';

        return (
          <Box
            key={i}
            role="button"
            onClick={() => onSelect(i)}
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: 16,
              padding: '18px 20px',
              borderRadius: 16,
              border: '2px solid var(--mantine-color-gray-3)',
              cursor: showAnswer ? 'default' : 'pointer',
              transition: 'outline-color 150ms ease, background 150ms ease',
              ...optionStyle,
            }}
          >
            <ThemeIcon
              size="lg"
              radius="xl"
              variant={iconVariant}
              color={iconColor}
            >
              {label}
            </ThemeIcon>
            <Text style={{ flex: 1 }} fw={500} size="lg">
              {option}
            </Text>
            {(isSelected || isCorrect) && (
              <Box
                style={{
                  color: isCorrect
                    ? 'var(--mantine-color-green-6)'
                    : 'var(--primary)',
                  display: 'flex',
                }}
              >
                <Check size={20} strokeWidth={2.5} />
              </Box>
            )}
          </Box>
        );
      })}
    </Stack>
  );
};
