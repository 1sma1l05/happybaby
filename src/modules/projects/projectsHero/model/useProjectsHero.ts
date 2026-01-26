import { useLocalized } from '@/shared/lib/i18n/useLocalized';
import { getProjectsHero } from '../api';
import { useSuspenseQuery } from '@tanstack/react-query';
import { fallbackProjectsHero } from './fallback';

export const useProjectsHero = () => {
  const { data } = useSuspenseQuery({
    queryKey: ['projectsHero'],
    queryFn: getProjectsHero,
  });
  const { tField } = useLocalized();
  const background = data.cover ? data.cover : fallbackProjectsHero.cover;
  const name = tField(data, 'name');
  const description = tField(data, 'description');
  return { data, background, name, description };
};
