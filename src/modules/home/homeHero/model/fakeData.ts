import { HeroData } from '@/shared/types';
import homeHeroBackground from '@/shared/assets/images/hero-background.jpg';
import { HeroItemType } from './types';

export const fakeDataHero: HeroData = {
  id: 0,
  media_item: homeHeroBackground,
  title: 'Радость ребенка',
  subtitle: 'Дарим радость, надежду и будущее детям с особенностями развития и их семьям',
};

export const fakeDataHeroItems: HeroItemType[] = [
  {
    number: '2002',
    text: 'fifash founded',
  },
  {
    number: '2002',
    text: 'fifash founded',
  },
  {
    number: '2002+',
    text: 'fifash founded',
  },
];
