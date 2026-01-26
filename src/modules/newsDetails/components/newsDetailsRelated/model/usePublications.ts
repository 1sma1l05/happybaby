import { useSuspenseQuery } from '@tanstack/react-query';
import { getPublications } from '../api';

export const usePublications = (page: number, limit: number) => {
  const { data } = useSuspenseQuery({
    queryKey: ['publications'],
    queryFn: () => getPublications(page, limit),
  });
  return { publications: data };
};
