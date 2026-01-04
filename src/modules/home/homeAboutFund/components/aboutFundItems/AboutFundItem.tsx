import styles from './AboutFundItems.module.scss';
import classNames from 'classnames';
import { Typography } from '@/shared/ui';
import { AboutFundItemType } from '@/modules/about/aboutFundItems/model/types';
import { useHomeAboutFund } from '../../model';

interface AboutFundItemProps {
  aboutFundItem: AboutFundItemType
  fallbackImages: string[]
  slug: string
}

export const AboutFundItem = ({ aboutFundItem, fallbackImages, slug }: AboutFundItemProps) => {
  const { tField } = useHomeAboutFund();
  const title = tField(aboutFundItem, 'title');
  const description = tField(aboutFundItem, 'description');
  const photos = aboutFundItem.photos.length > 0 ? aboutFundItem.photos : fallbackImages

  return (
    <div className={classNames(styles['about-fund__item'], styles[`about-fund__item--${slug}`])}>
      <div className={styles['about-fund__item-info']}>
        <Typography color='brown' variant='h3' weight='bold' className={styles['about-fund__item-title']}>
          {title}
        </Typography>
        <Typography color='gray-950' variant='h5' weight='regular' className={styles['about-fund__item-text']}>
          {description}
        </Typography>
      </div>
      {photos && photos.length > 1 ? (
        <div className={styles['about-fund__item-img-wrapper']}>
          {photos.map((item, index) => (
            <div className={classNames(styles['about-fund__item-img'], styles[`about-fund__item-img--${String(index)}`])} key={index}>
              <img src={photos[index] ?? item} alt='img' />
            </div>
          ))}
        </div>
      ) : (
        <div className={styles['about-fund__item-img']}>
          <img src={photos[0]} alt='img' />
        </div>
      )}
    </div>
  );
};
