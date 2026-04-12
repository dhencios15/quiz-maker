import { Button, Modal, Stack, Text, Title } from '@mantine/core';

type TimesUpModalProps = {
  isTimedOut: boolean;
  isSubmitting: boolean;
  handleSubmit: () => void;
};

export const TimesUpModal = ({
  isTimedOut,
  isSubmitting,
  handleSubmit,
}: TimesUpModalProps) => {
  return (
    <Modal
      opened={isTimedOut}
      onClose={() => {}}
      withCloseButton={false}
      centered
      radius="lg"
    >
      <Stack align="center" gap="md" py="md">
        <Title order={3} style={{ fontFamily: 'Manrope, sans-serif' }}>
          {"Time's Up!"}
        </Title>
        <Text c="dimmed" ta="center">
          Your answers have been saved. Ready to submit?
        </Text>
        <Button
          size="lg"
          loading={isSubmitting}
          onClick={handleSubmit}
          styles={{
            root: {
              background: 'linear-gradient(135deg, #0044b8 0%, #095ae9 100%)',
              borderRadius: 12,
              height: 48,
              paddingInline: 32,
            },
          }}
        >
          Submit Quiz
        </Button>
      </Stack>
    </Modal>
  );
};
