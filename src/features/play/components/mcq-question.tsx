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
};

export const McqQuestion = ({
  question,
  selectedIndex,
  onSelect,
}: McqQuestionProps) => {
  return (
    <Stack gap="sm">
      {question.options.map((option, i) => {
        const isSelected = i === selectedIndex;
        const label = OPTION_LABELS[i] ?? String(i + 1);

        const selectedStyle = isSelected
          ? {
              background: 'var(--mantine-color-blue-1)',
              outline: '2px solid var(--primary)',
            }
          : {
              background: 'var(--surface-container-low)',
              outline: '2px solid transparent',
            };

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
              cursor: 'pointer',
              transition: 'outline-color 150ms ease, background 150ms ease',
              ...selectedStyle,
            }}
          >
            <ThemeIcon
              size="lg"
              radius="xl"
              variant={isSelected ? 'filled' : 'light'}
              color={isSelected ? 'blue' : 'gray'}
            >
              {label}
            </ThemeIcon>

            <Text style={{ flex: 1 }} fw={500} size="lg">
              {option}
            </Text>

            {isSelected && (
              <Box style={{ color: 'var(--primary)', display: 'flex' }}>
                <Check size={20} strokeWidth={2.5} />
              </Box>
            )}
          </Box>
        );
      })}
    </Stack>
  );
};
