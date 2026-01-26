import styles from './AboutHero.module.scss';
import { useAboutHero } from '../model';
import { Typography } from '@/shared/ui';
import { HeroWrapper } from '@/components';

export const AboutHero = () => {
  const { background, name, description } = useAboutHero();
  return (
    <HeroWrapper heroType='primary' heroPage='about' background={background}>
      <div className={styles['about-hero__content']}>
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
            className={styles['about-hero__description']}>
            {description}
          </Typography>
        )}
      </div>
    </HeroWrapper>
  );
};
