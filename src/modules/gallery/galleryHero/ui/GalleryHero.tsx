import styles from './GalleryHero.module.scss';
import { useGalleryHero } from '../model';
import { Typography } from '@/shared/ui';
import { HeroWrapper } from '@/components';

export const GalleryHero = () => {
  const { background, name, description } = useGalleryHero();
  return (
    <HeroWrapper heroType='primary' heroPage='about' background={background}>
      <div className={styles['gallery-hero__content']}>
        {name && (
          <Typography color='white-100' variant='h1' weight='bold'>
            {name}
          </Typography>
        )}
        {description && (
          <Typography
            color='white-100'
            variant='h5'
            weight='regular'
            className={styles['gallery-hero__description']}>
            {description}
          </Typography>
        )}
      </div>
    </HeroWrapper>
  );
};
