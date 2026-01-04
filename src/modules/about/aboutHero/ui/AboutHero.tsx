import styles from './AboutHero.module.scss';
import { HeroWrapper } from '@/components';
import { useAboutHero } from '../model';
import aboutHeroBackground from '@/shared/assets/images/about-hero-background.jpg';
import { Typography } from '@/shared/ui';

export const AboutHero = () => {
  const { aboutHeroData } = useAboutHero();
  
  return (
    <HeroWrapper type='primary' background={aboutHeroData.cover ? aboutHeroData.cover : aboutHeroBackground}>
      <div className={styles['home-hero__content']}>
        <Typography color='white-100' variant='h1' weight='bold' className={styles['home-hero__title']}>
          {aboutHeroData.name_ru}
        </Typography>
        <Typography color='white-100' variant='h5' weight='regular' className={styles['home-hero__subtitle']}>
          {aboutHeroData.description_ru}
        </Typography>
      </div>
    </HeroWrapper>
  )
};
