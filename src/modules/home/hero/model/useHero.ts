import { HeroItemType } from './types';
import { useSuspenseQuery } from '@tanstack/react-query';
import { getHero } from '../api';
import { useLocalized } from '@/shared/lib/i18n/useLocalized';
import { fallbackHero } from './fallback';

const heroItems: HeroItemType[] = [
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

export const useHero = () => {
  const { data } = useSuspenseQuery({
    queryKey: ['hero'],
    queryFn: getHero,
    retry: false,
  });
  const { tField } = useLocalized();
  const background = data.media_item ? data.media_item : fallbackHero.media_item;
  const title = tField(data, 'title');
  const subtitle = tField(data, 'subtitle');
  const note = tField(data, 'note');

  return { hero: data, background, title, subtitle, note, heroItems };
};
