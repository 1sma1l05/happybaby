import { useLocalized } from '@/shared/lib/i18n/useLocalized';
import { getReportsHero } from '../api';
import { useSuspenseQuery } from '@tanstack/react-query';
import { fallbackDocumentsHero } from './fallback';

export const useDocumentsHero = () => {
  const { data } = useSuspenseQuery({
    queryKey: ['documents'],
    queryFn: getReportsHero,
  });
  const background = data.cover ? data.cover : fallbackDocumentsHero.cover;
  const { tField } = useLocalized();
  const name = tField(data, 'name');
  const description = tField(data, 'description');
  return { background, name, description };
};
