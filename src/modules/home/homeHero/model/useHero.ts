import { useLocalized } from '@/shared/lib/i18n/useLocalized';
import { HeroItemType } from './types';
import { useSuspenseQuery } from '@tanstack/react-query';
import { getHero } from '../api';

const heroItemsData: HeroItemType[] = [
  {
    number: '2002',
    text: 'fifash founded'
  },
  {
    number: '2002',
    text: 'fifash founded'
  },
  {
    number: '2002',
    text: 'fifash founded'
  }
]

export const useHero = () => {
  const { data } = useSuspenseQuery({
    queryKey: ['hero'],
    queryFn: getHero
  });
  const { tField } = useLocalized();
  const title = tField(data, 'title');
  const subtitle = tField(data, 'subtitle');
  const note = tField(data, 'note');

  return { hero: data, title, subtitle, note, heroItemsData }
};
