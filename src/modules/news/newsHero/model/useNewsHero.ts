import { fakeDataNewsHero } from './fakeData';

export const useNewsHero = () => {
  const data = fakeDataNewsHero;
  return {
    newsHeroData: data,
  };
};
