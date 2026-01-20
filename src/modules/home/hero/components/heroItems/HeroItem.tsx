import styles from './HeroItems.module.scss';
import classNames from 'classnames';
import type { HeroItemType } from '../../model';
import { Typography } from '@/shared/ui';

interface HeroItemProps {
  heroItem: HeroItemType;
  index: number;
  heroItemsLength: number;
}

export const HeroItem = ({ heroItem, index, heroItemsLength }: HeroItemProps) => {
  return (
    <>
      <div className={classNames(styles['hero__item'], index === heroItemsLength - 1 && styles['hero__item--third'])}>
        <Typography color='brown' variant='text1' weight='bold' align='center' className={styles['hero__item-title']}>
          {heroItem.number}
        </Typography>
        <Typography color='brown' variant='text2' weight='regular' align='center' transform='capitalize' className={styles['hero__item-text']}>
          {heroItem.text}
        </Typography>
      </div>
      {index === heroItemsLength - 1 ? null : <div className={classNames(styles['hero__line'], index === heroItemsLength - 2 && styles['hero__line--second'])} />}
    </>
  );
};
