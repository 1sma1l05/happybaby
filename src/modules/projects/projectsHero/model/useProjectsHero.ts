import { useLocalized } from '@/shared/lib/i18n/useLocalized';

const data = {
  page: 'about-us',
  name_ru: 'О нас',
  name_en: 'About us',
  description_ru: 'о нас',
  description_en: 'about us',
  cover: null,
};

export const useProjectsHero = () => {
  // const { data } = useSuspenseQuery({
  //   queryKey: ['projects-hero'],
  //   queryFn: getProjectsHero,
  // });
  const { tField } = useLocalized();
  const name = tField(data, 'name');
  const description = tField(data, 'description');

  return { projectsHero: data, name, description };
};
