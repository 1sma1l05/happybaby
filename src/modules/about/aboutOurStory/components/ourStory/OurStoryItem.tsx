import styles from './OurStory.module.scss';
import { OurStoryItemType } from '../../model';
import classNames from 'classnames';
import { Typography } from '@/shared/ui';

export const OurStoryItem = ({ id, title, text, image }: OurStoryItemType) => {
  return (
    <div className={classNames(styles['our-story__block'], styles[`our-story__block--${id}`])}>
      <div className={styles['our-story__info']}>
        <Typography color='brown' variant='h3' weight='bold'>
          {title}
        </Typography>
        <Typography color='gray-950' variant='h5' weight='regular' className={styles['our-story__text']}>
          {text}
        </Typography>
      </div>
      <div className={styles['our-story__img']}>
        <img src={image} alt='img' />
      </div>
    </div>
  );
};
