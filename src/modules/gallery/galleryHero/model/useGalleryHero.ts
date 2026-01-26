import { getGallery } from '../api';
import { useLocalized } from '@/shared/lib/i18n/useLocalized';
import { useSuspenseQuery } from '@tanstack/react-query';
import { fallbackGalleryHero } from './fallback';

export const useGalleryHero = () => {
  const { data } = useSuspenseQuery({
    queryKey: ['galleryHero'],
    queryFn: getGallery,
  });
  const background = data?.cover ? data.cover : fallbackGalleryHero.cover;
  const { tField } = useLocalized();
  const name = tField(data || fallbackGalleryHero, 'name');
  const description = tField(data || fallbackGalleryHero, 'description');
  return { background, name, description };
};
