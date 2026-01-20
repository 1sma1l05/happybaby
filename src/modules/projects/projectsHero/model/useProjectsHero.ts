import { env } from '@/shared/config/env';
import { useLocalized } from '@/shared/lib/i18n/useLocalized';
import { getProjectsHero } from '../api';
import projectsHeroBlock from '@/shared/assets/images/projects-hero-block.jpg';
import { useSuspenseQuery } from '@tanstack/react-query';

export const useProjectsHero = () => {
  const { data } = useSuspenseQuery({
    queryKey: ['projectsHero'],
    queryFn: getProjectsHero,
  });
  const background = data.cover ? env.MEDIA_BASE_URL + data.cover : projectsHeroBlock;
  const { tField } = useLocalized();
  const name = tField(data, 'name');
  const description = tField(data, 'description');
  return { background, name, description };
};
