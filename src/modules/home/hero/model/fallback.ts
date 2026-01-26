import homeHeroBackground from '@/shared/assets/images/home-hero-background.jpg';
import { HeroItemType, HeroType } from './types';

export const fallbackHero: HeroType = {
  id: 1,
  logo: '',
  media_item: homeHeroBackground,
  title_ru: 'Радость ребенка',
  title_en: 'Happy Baby',
  subtitle_ru: 'Дарим радость, надежду и будущее детям с особенностями развития и их семьям',
  subtitle_en: 'We bring joy, hope, and a future to children with special needs and their families',
};

export const heroItems: HeroItemType[] = [
  {
    number: '2002',
    text: 'fifash founded',
  },
  {
    number: '2002',
    text: 'fifash founded',
  },
  {
    number: '2002',
    text: 'fifash founded',
  },
];
