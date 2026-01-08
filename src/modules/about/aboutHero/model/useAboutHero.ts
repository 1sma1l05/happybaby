import { useSuspenseQuery } from '@tanstack/react-query';
import { getAboutHero } from '../api';
import { useLocalized } from '@/shared/lib/i18n/useLocalized';

export const useAboutHero = () => {
  const { data } = useSuspenseQuery({
    queryKey: ['about-hero'],
    queryFn: getAboutHero,
  });
  const { tField } = useLocalized();
  const name = tField(data, 'name');
  const description = tField(data, 'description');

  return { aboutHero: data, tField, name, description };
};
