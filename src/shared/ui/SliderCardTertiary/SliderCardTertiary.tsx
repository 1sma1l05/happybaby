import styles from './SliderCardTertiary.module.scss';
import CardTertiaryImage from '../../assets/images/card-tertiary-image.jpg';
import { Typography } from '@/shared/ui';

interface SliderCardTertiaryProps {
  id?: number;
  title?: string;
  text?: string;
}

export const SliderCardTertiary = ({ title, text }: SliderCardTertiaryProps) => {
  return (
    <div className={styles['card']}>
      <div className={styles['card__image']}>
        <img src={CardTertiaryImage} alt='img' />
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
