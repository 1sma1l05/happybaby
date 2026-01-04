import styles from './FundItems.module.scss';
import classNames from 'classnames';
import { Typography } from '@/shared/ui';
import { AboutFundItemType, useAboutFundItems } from '../../model';

interface AboutFundItemProps {
  fundItem: AboutFundItemType
  fallbackImages: string[]
  slug: string
}

export const FundItem = ({ fundItem, fallbackImages, slug }: AboutFundItemProps) => {
  const { tField } = useAboutFundItems();
  const title = tField(fundItem, 'title');
  const description = tField(fundItem, 'description');
  const photos = fundItem.photos.length > 0 ? fundItem.photos : fallbackImages

  return (
    <div className={classNames(styles['about-fund-item__block'], styles[`about-fund-item__block--${slug}`])}>
      <div className={styles['about-fund-item__info']}>
        <Typography color='brown' variant='h3' weight='bold'>
          {title}
        </Typography>
        <Typography color='gray-950' variant='h5' weight='regular' className={styles['about-fund-item__text']}>
          {description}
        </Typography>
      </div>
      <div className={styles['about-fund-item__img']}>
        <img src={photos[0]} alt='img' />
      </div>
    </div>
  );
};
