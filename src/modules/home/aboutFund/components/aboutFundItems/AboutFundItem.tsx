import styles from './AboutFundItems.module.scss';
import { useAboutFund } from '../../model';
import classNames from 'classnames';
import {
  MissionAndGoalsItemType,
  MissionAndGoalsMedia,
} from '@/modules/about/missionAndGoals/model';
import { Typography } from '@/shared/ui';
import { env } from '@/shared/config/env';
import { parseHtmlToTypography } from '@/shared/lib';

interface AboutFundItemProps {
  aboutFundItem: MissionAndGoalsItemType;
  fallbackImages: MissionAndGoalsMedia[];
  slug: string;
}

export const AboutFundItem = ({ aboutFundItem, fallbackImages, slug }: AboutFundItemProps) => {
  const { tField } = useAboutFund();
  if (!aboutFundItem) {
    return null; // or loader / skeleton
  }
  const title = tField(aboutFundItem, 'title');
  const description = tField(aboutFundItem, 'description');
  const photos =
    aboutFundItem.photos && aboutFundItem.photos.length > 0 ? aboutFundItem.photos : fallbackImages;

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
        <div className={styles['about-fund__item-description']}>
          {description && parseHtmlToTypography(description, 'gray-950', 'h5')}
        </div>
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
