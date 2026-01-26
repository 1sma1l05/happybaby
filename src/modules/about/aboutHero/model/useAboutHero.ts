import { getAboutHero } from '../api';
import { useLocalized } from '@/shared/lib/i18n/useLocalized';
import { useSuspenseQuery } from '@tanstack/react-query';
import { fallbackAboutHero } from './fallback';

export const useAboutHero = () => {
  const { data } = useSuspenseQuery({
    queryKey: ['aboutHero'],
    queryFn: getAboutHero,
  });
  const { tField } = useLocalized();
  const background = data.cover ? data.cover : fallbackAboutHero.cover;
  const name = tField(data, 'name');
  const description = tField(data, 'description');
  return { data, background, name, description };
};
