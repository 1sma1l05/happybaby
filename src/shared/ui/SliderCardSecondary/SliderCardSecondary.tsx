import styles from './SliderCardSecondary.module.scss';
import { Typography } from '../typography/view/Typography';
import { SliderCardSecondaryType } from '@/shared/types';

export const SliderCardSecondary = ({ logo, title }: SliderCardSecondaryType) => {
  return (
    <div className={styles['slider-card']}>
      <div className={styles['slider-card__img']}>
        <img src={logo} alt='img' />
      </div>
      <Typography color='gray-950' variant='h4' weight='semibold' className={styles['slider-card__title']}>
        {title}
      </Typography>
    </div>
  );
};
