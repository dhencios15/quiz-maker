import type { Question } from '@/types/quiz';
import { Button, Stack } from '@mantine/core';
import { useCreateQuestion } from '../../hooks/use-create-question';
import { useUpdateQuestion } from '../../hooks/use-update-question';
import { CodeFields } from './code-fields';
import { McqFields } from './mcq-fields';
import {
  defaultFormValues,
  QuestionFormProvider,
  questionToFormValues,
  toCreateInput,
  toUpdateInput,
  useQuestionForm,
  type QuestionFormValues,
} from './question-form.context';
import { QuestionTypeSelector } from './question-type-selector';
import { ShortAnswerFields } from './short-answer.fields';

function validate(
  values: QuestionFormValues,
): Partial<Record<keyof QuestionFormValues, string>> {
  const errors: Partial<Record<keyof QuestionFormValues, string>> = {};

  if (!values.prompt.trim()) errors.prompt = 'Prompt is required';

  if (values.type === 'mcq') {
    if (values.options.length < 2)
      errors.options = 'At least 2 options required';
    if (values.correctAnswerIndex < 0)
      errors.correctAnswerIndex = 'Select the correct answer';
  }

  if (values.type === 'short') {
    if (!values.correctAnswerText.trim())
      errors.correctAnswerText = 'Correct answer is required';
  }

  return errors;
}

type QuestionFormProps = {
  quizId: number;
  editingQuestion?: Question | null;
  onSaved: () => void;
};

export const QuestionForm = ({
  quizId,
  editingQuestion,
  onSaved,
}: QuestionFormProps) => {
  const { mutate: createQuestion, isPending: isCreating } = useCreateQuestion();
  const { mutate: updateQuestion, isPending: isUpdating } = useUpdateQuestion();

  const form = useQuestionForm({
    validate,
    initialValues: editingQuestion
      ? questionToFormValues(editingQuestion)
      : defaultFormValues,
  });

  const handleSubmit = (values: QuestionFormValues) => {
    if (editingQuestion) {
      updateQuestion({
        questionId: editingQuestion.id,
        input: toUpdateInput(values, editingQuestion),
      });
    } else {
      createQuestion(
        { quizId, ...toCreateInput(values) },
        {
          onSuccess: () => {
            form.reset();
            onSaved();
          },
        },
      );
    }
  };

  return (
    <QuestionFormProvider form={form}>
      <form onSubmit={form.onSubmit(handleSubmit)}>
        <Stack gap="lg">
          <QuestionTypeSelector
            disabled={!!editingQuestion} // can't change type on edit
          />

          {form.values.type === 'mcq' && <McqFields />}
          {form.values.type === 'short' && <ShortAnswerFields />}
          {form.values.type === 'code' && <CodeFields />}

          <Button type="submit" loading={isCreating || isUpdating}>
            {editingQuestion ? 'Save Changes' : 'Add Question'}
          </Button>
        </Stack>
      </form>
    </QuestionFormProvider>
  );
};
