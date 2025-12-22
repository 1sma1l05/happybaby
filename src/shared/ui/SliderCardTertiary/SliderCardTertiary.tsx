import styles from './SliderCardTertiary.module.scss';
import { Typography } from '@/shared/ui';
import { SliderCardTertiaryType } from '@/shared/types';

export const SliderCardTertiary = ({ image, title, text }: SliderCardTertiaryType) => {
  return (
    <div className={styles['card']}>
      <div className={styles['card__image']}>
        <img src={image} alt='img' />
      </div>
      {title && (
        <Typography color='gray-950' variant='h4' weight='semibold' align='center' className={styles['card__title']}>
          {title}
        </Typography>
      )}
      {text && (
        <Typography color='gray-950' variant='h5' weight='regular' align='center' className={styles['card__text']}>
          {text}
        </Typography>
      )}
    </div>
  );
};
