import styles from './HeroItems.module.scss';
import classNames from 'classnames';
import { Typography } from '@/shared/ui';
import type { HeroItemType } from '../../model';

interface HeroItemProps {
  heroItem: HeroItemType;
  idx: number;
  heroItemsLength: number;
}

export const HeroItem = ({ heroItem, idx, heroItemsLength }: HeroItemProps) => {
  return (
    <>
      <div className={classNames(styles.hero__item, idx === heroItemsLength - 1 && styles['hero__item--third'])}>
        <Typography color='brown' variant='text1' weight='bold' align='center' className={styles['hero__item-title']}>
          {heroItem.number}
        </Typography>
        <Typography color='brown' variant='text2' weight='regular' align='center' transform='capitalize' className={styles['hero__item-text']}>
          {heroItem.text}
        </Typography>
      </div>
      {idx === heroItemsLength - 1 ? null : <div className={classNames(styles.hero__line, idx === heroItemsLength - 2 && styles['hero__line--second'])} />}
    </>
  );
};
