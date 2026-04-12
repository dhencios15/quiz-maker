export type ResultDetail = {
  questionId: number;
  correct: boolean;
  expected?: string;
};

export type Result = {
  score: number;
  details: ResultDetail[];
};
