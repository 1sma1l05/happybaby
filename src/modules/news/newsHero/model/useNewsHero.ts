import { getNewsHero } from '../api';
import { useLocalized } from '@/shared/lib/i18n/useLocalized';
import { useSuspenseQuery } from '@tanstack/react-query';
import { fallbackNewsHero } from './fallback';

export const useNewsHero = () => {
  const { data } = useSuspenseQuery({
    queryKey: ['newsHero'],
    queryFn: getNewsHero,
  });
  const background = data.cover ? data.cover : fallbackNewsHero.cover;
  const { tField } = useLocalized();
  const name = tField(data, 'name');
  const description = tField(data, 'description');
  return { background, name, description };
};
