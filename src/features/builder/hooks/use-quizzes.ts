import { useQuery } from '@tanstack/react-query';
import { useMemo, useState } from 'react';
import { quizzesQueryOptions } from '../queries/quizzes.query';

export type StatusFilter = 'all' | 'published' | 'draft';
export type SortOrder = 'newest' | 'oldest' | 'title';

export interface UseQuizzesOptions {
  initialStatusFilter?: StatusFilter;
}

export const useQuizzes = (options?: UseQuizzesOptions) => {
  const { data: quizzes, isLoading } = useQuery(quizzesQueryOptions);
  const [statusFilter, setStatusFilter] = useState<StatusFilter>(
    options?.initialStatusFilter ?? 'all'
  );
  const [sortOrder, setSortOrder] = useState<SortOrder>('newest');
  const [search, setSearch] = useState('');

  const filtered = useMemo(() => {
    if (!quizzes) return [];
    let result = [...quizzes];

    if (search) {
      result = result.filter((q) =>
        q.title.toLowerCase().includes(search.toLowerCase())
      );
    }

    if (statusFilter === 'published')
      result = result.filter((q) => q.isPublished);
    if (statusFilter === 'draft') result = result.filter((q) => !q.isPublished);
    if (sortOrder === 'newest')
      result.sort(
        (a, b) =>
          new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime(),
      );
    if (sortOrder === 'oldest')
      result.sort(
        (a, b) =>
          new Date(a.createdAt).getTime() - new Date(b.createdAt).getTime(),
      );
    if (sortOrder === 'title')
      result.sort((a, b) => a.title.localeCompare(b.title));
    return result;
  }, [quizzes, statusFilter, sortOrder, search]);

  return {
    quizzes: filtered,
    isLoading,
    statusFilter,
    setStatusFilter,
    sortOrder,
    setSortOrder,
    search,
    setSearch,
  };
};
