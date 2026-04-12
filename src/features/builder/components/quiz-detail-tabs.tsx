import type { QuizWithQuestions } from '@/types/quiz';
import { Container, Tabs, Text } from '@mantine/core';
import { QuizDetailForm } from './quiz-detail-form';

type QuizDetailTabsProps = {
  quiz: QuizWithQuestions;
};

export const QuizDetailTabs = ({ quiz }: QuizDetailTabsProps) => {
  return (
    <Tabs
      defaultValue="questions"
      px={32}
      pt={24}
      variant="pills"
      styles={{
        list: {
          justifyContent: 'center',
          borderBottom: 'none',
          gap: 8,
          padding: 4,
          background: 'var(--surface-container-low)',
          borderRadius: 999,
          width: 'fit-content',
          margin: '0 auto',
        },
        tab: {
          borderRadius: 999,
          fontWeight: 600,
          paddingInline: 18,
          height: 36,
        },
      }}
    >
      <Tabs.List>
        <Tabs.Tab value="settings">Quiz Settings</Tabs.Tab>
        <Tabs.Tab value="questions">
          Questions ({quiz.questions.length})
        </Tabs.Tab>
      </Tabs.List>

      <Tabs.Panel value="settings" pt="md">
        <Container size={900} px={0} py="md">
          <QuizDetailForm quiz={quiz} />
        </Container>
      </Tabs.Panel>
      <Tabs.Panel value="questions" pt="md">
        <Text>Questions</Text>
        {/* <QuizQuestionsSection quizId={quiz.id} questions={quiz.questions} /> */}
      </Tabs.Panel>
    </Tabs>
  );
};
