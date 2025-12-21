import styles from './AboutFundItems.module.scss';
import { AboutFundItemType } from '../../model';
import classNames from 'classnames';
import { Typography } from '@/shared/ui';

export const AboutFundItem = ({ id, title, description, images }: AboutFundItemType) => {
  return (
    <div className={classNames(styles['about-fund__item'], styles[`about-fund__item--${id}`])}>
      <div className={styles['about-fund__item-info']}>
        <Typography color='brown' variant='h3' weight='bold' className={styles['about-fund__item-title']}>
          {title}
        </Typography>
        <Typography color='gray-950' variant='h5' weight='regular' className={styles['about-fund__item-text']}>
          {description}
        </Typography>
      </div>
      {images.length > 1 ? (
        <div className={styles['about-fund__item-img-wrapper']}>
          {images.map((item, index) => (
            <div className={classNames(styles['about-fund__item-img'], styles[`about-fund__item-img--${String(index)}`])} key={index}>
              <img src={item} alt='img' />
            </div>
          ))}
        </div>
      ) : (
        <div className={styles['about-fund__item-img']}>
          <img src={images[0]} alt='img' />
        </div>
      )}
    </div>
  );
};
