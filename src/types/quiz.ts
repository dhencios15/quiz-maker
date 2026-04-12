export type Quiz = {
  id: number;
  title: string;
  description: string;
  isPublished: boolean;
  createdAt: string;
  timeLimitSeconds?: number | undefined;
};
