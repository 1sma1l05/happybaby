import { useNewsHero } from '../model';
import { HeroSecondary } from '@/components/heroSecondary/HeroSecondary';

export const NewsHero = () => {
  const { newsHeroData } = useNewsHero();
  return <HeroSecondary heroData={newsHeroData} />;
};
