import { useNewsHero } from '../model';
import { HeroSecondary } from '@/components/heroSecondary/HeroSecondary';

export const NewsDetailsHero = () => {
  const { newsHeroDetailsData } = useNewsHero();
  return <HeroSecondary heroData={newsHeroDetailsData} />;
};
