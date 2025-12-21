import { fakeDataHero, fakeDataHeroItems } from './fakeData';

export const useHero = () => {
  const heroData = fakeDataHero;
  const heroItemsData = fakeDataHeroItems;
  return {
    hero: heroData,
    heroItems: heroItemsData,
  };
};
