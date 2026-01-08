import styles from './MissionAndGoalsItems.module.scss';
import { MissionAndGoalsItemType, useMissionAndGoals } from '../../model';
import classNames from 'classnames';
import { Typography } from '@/shared/ui';

interface AboutItemProps {
  aboutItem: MissionAndGoalsItemType;
  fallbackImages: string[];
  slug: string;
}

export const MissionAndGoalsItem = ({ aboutItem, fallbackImages, slug }: AboutItemProps) => {
  const { tField } = useMissionAndGoals();
  const title = tField(aboutItem, 'title');
  const description = tField(aboutItem, 'description');
  const photos = aboutItem.photos.length > 0 ? aboutItem.photos : fallbackImages;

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
