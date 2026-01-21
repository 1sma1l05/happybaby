import { env } from '@/shared/config/env';
import { getAboutHero } from '../api';
import { useLocalized } from '@/shared/lib/i18n/useLocalized';
import { useSuspenseQuery } from '@tanstack/react-query';
import aboutHeroBackground from '@/shared/assets/images/about-hero-background.jpg';

export const useAboutHero = () => {
  const { data } = useSuspenseQuery({
    queryKey: ['aboutHero'],
    queryFn: getAboutHero,
  });
  const background = data.cover ? env.MEDIA_BASE_URL + data.cover : aboutHeroBackground;
  const { tField } = useLocalized();
  const name = tField(data, 'name');
  const description = tField(data, 'description');
  return { background, name, description };
};
