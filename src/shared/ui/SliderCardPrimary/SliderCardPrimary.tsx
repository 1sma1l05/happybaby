import styles from './SliderCardPrimary.module.scss';
import { useLocalized } from '@/shared/lib/i18n/useLocalized';
import { ProjectType } from '@/shared/types';
import { Button, Typography } from '@/shared/ui';
import { env } from '@/shared/config';

interface SliderCardPrimaryProps {
  keyProgram: ProjectType;
}

export const SliderCardPrimary = ({ keyProgram }: SliderCardPrimaryProps) => {
  const { tField } = useLocalized();
  const title = tField(keyProgram, 'title');

  return (
    <div className={styles['slider-card']}>
      <div className={styles['slider-card__background-wrapper']}>
        <img src={env.MEDIA_BASE_URL + keyProgram.photo} alt='image' className={styles['slider-card__background']} />
      </div>
      <Typography color='white-100' variant='h4' weight='bold' className={styles['slider-card__title']}>
        {title}
      </Typography>
      <Button type='details' className={styles['slider-card__button']} />
    </div>
  );
};
