import { getProjects } from '../api';
import { useSuspenseQuery } from '@tanstack/react-query';

export const useProjects = () => {
  const { data } = useSuspenseQuery({
    queryKey: ['projects'],
    queryFn: getProjects,
  });
  return { projects: data };
};
