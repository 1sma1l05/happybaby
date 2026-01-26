import styles from './MissionAndGoalsItems.module.scss';
import { MissionAndGoalsItemType, MissionAndGoalsMedia, useMissionAndGoals } from '../../model';
import classNames from 'classnames';
import { env } from '@/shared/config/env';
import { Typography } from '@/shared/ui';

interface AboutItemProps {
  aboutFundItem: MissionAndGoalsItemType;
  fallbackImages: MissionAndGoalsMedia[];
  slug: string;
}

export const MissionAndGoalsItem = ({ aboutFundItem, fallbackImages, slug }: AboutItemProps) => {
  const { tField } = useMissionAndGoals();
  const title = tField(aboutFundItem, 'title');
  const description = tField(aboutFundItem, 'description');
  const photos = aboutFundItem.photos.length > 0 ? aboutFundItem.photos : fallbackImages;

  return (
    <div className={classNames(styles['about-fund__item'], styles[`about-fund__item--${slug}`])}>
      <div className={styles['about-fund__item-info']}>
        <Typography
          color='brown'
          variant='h3'
          weight='bold'
          className={styles['about-fund__item-title']}>
          {title}
        </Typography>
        <Typography
          color='gray-950'
          variant='h5'
          weight='regular'
          className={styles['about-fund__item-text']}>
          {description}
        </Typography>
      </div>
      {photos.length > 1 ? (
        <div className={styles['about-fund__item-img-wrapper']}>
          {photos.map((item, index) => (
            <div
              className={classNames(
                styles['about-fund__item-img'],
                styles[`about-fund__item-img--${String(index)}`],
              )}
              key={index}>
              <img src={env.MEDIA_BASE_URL + item.photo} alt='img' />
            </div>
          ))}
        </div>
      ) : (
        <div className={styles['about-fund__item-img']}>
          <img src={env.MEDIA_BASE_URL + photos[0].photo} alt='img' />
        </div>
      )}
    </div>
  );
};
