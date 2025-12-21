import { fakeDataProjectsHero, fakeDataProjectsHeroBlock } from './fakeData';

export const useProjectsHero = () => {
  const heroData = fakeDataProjectsHero;
  const heroBlockData = fakeDataProjectsHeroBlock;
  return {
    heroData,
    heroBlockData,
  };
};
