import { getProjects } from '../api';
import { useLocalized } from '@/shared/lib/i18n/useLocalized';
import { useSuspenseQuery } from '@tanstack/react-query';

export const useProjects = () => {
  const { data } = useSuspenseQuery({
    queryKey: ['projects'],
    queryFn: getProjects,
  });
  const { tField } = useLocalized();

  return { projects: data, tField };
};
