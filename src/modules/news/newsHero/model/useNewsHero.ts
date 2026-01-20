import { env } from '@/shared/config/env';
import { getNewsHero } from '../api';
import { useLocalized } from '@/shared/lib/i18n/useLocalized';
import { useSuspenseQuery } from '@tanstack/react-query';
import newsHeroBackground from '@/shared/assets/images/news-hero-background.jpg';

export const useNewsHero = () => {
  const { data } = useSuspenseQuery({
    queryKey: ['newsHero'],
    queryFn: getNewsHero,
  });
  const background = data.cover ? env.MEDIA_BASE_URL + data.cover : newsHeroBackground;
  const { tField } = useLocalized();
  const name = tField(data, 'name');
  return { background, name };
};
