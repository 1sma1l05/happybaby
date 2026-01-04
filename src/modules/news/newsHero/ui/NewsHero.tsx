import { Hero } from '@/components';
import { useNewsHero } from '../model';

export const NewsHero = () => {
  const { newsHeroData } = useNewsHero();
  return <Hero type='secondary' heroData={newsHeroData} />;
};
