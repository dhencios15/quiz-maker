import { Box, Code, Collapse, Text, UnstyledButton } from '@mantine/core';
import { useDisclosure } from '@mantine/hooks';
import { ChevronDown, ChevronUp } from 'lucide-react';

export const CodeAnswer = ({ code }: { code: string }) => {
  const [opened, { toggle }] = useDisclosure(false);
  return (
    <Box>
      <UnstyledButton
        onClick={toggle}
        style={{
          display: 'flex',
          alignItems: 'center',
          gap: 4,
          marginBottom: 4,
        }}
      >
        <Text size="xs" fw={600} c="dimmed">
          Your code
        </Text>
        {opened ? (
          <ChevronUp size={12} color="var(--mantine-color-dimmed)" />
        ) : (
          <ChevronDown size={12} color="var(--mantine-color-dimmed)" />
        )}
      </UnstyledButton>
      <Collapse expanded={opened}>
        <Code block style={{ fontSize: 12, maxHeight: 200, overflowY: 'auto' }}>
          {code}
        </Code>
      </Collapse>
    </Box>
  );
};
