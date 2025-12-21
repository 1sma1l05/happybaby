import { fakeDataAboutHero } from './fakeData';

export const useAboutHero = () => {
  const data = fakeDataAboutHero;
  return { ...data };
};
