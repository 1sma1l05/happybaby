import styles from './AboutHero.module.scss';
import { useAboutHero } from '../model';
import { Typography } from '@/shared/ui';
import { HeroWrapper } from '@/components';
import aboutHeroBackground from '@/shared/assets/images/about-hero-background.jpg';

export const AboutHero = () => {
  const { aboutHero, name, description } = useAboutHero();

  return (
    <HeroWrapper heroType='primary' heroPage='about' background={aboutHero.cover ? aboutHero.cover : aboutHeroBackground}>
      <div className={styles['about-hero__content']}>
        <Typography color='white-100' variant='h1' weight='bold' className={styles['about-hero__name']}>
          {name}
        </Typography>
        <Typography color='white-100' variant='h5' weight='regular' className={styles['about-hero__description']}>
          {description}
        </Typography>
      </div>
    </HeroWrapper>
  );
};
