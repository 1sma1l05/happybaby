import { Hero } from '@/components';
import { useNewsHero } from '../model';

export const NewsDetailsHero = () => {
  const { newsHeroDetailsData } = useNewsHero();
  return <Hero type='secondary' heroData={newsHeroDetailsData} />
};
