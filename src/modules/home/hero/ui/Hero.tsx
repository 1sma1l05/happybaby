import styles from './Hero.module.scss';
import { useHero } from '../model';
import { HeroItems } from '../components';
import { Typography } from '@/shared/ui';
import { HeroWrapper } from '@/components';
import homeHeroBackground from '@/shared/assets/images/home-hero-background.jpg';

export const Hero = () => {
  const { hero, title, subtitle, note } = useHero();
  const background = hero.media_item ? hero.media_item : homeHeroBackground;

  return (
    <HeroWrapper heroType='primary' heroPage='home' background={background}>
      <div className={styles['home-hero__content']}>
        <Typography color='white-100' variant='h1' weight='bold' className={styles['home-hero__title']}>
          {title}
        </Typography>
        <Typography color='white-100' variant='h5' weight='regular' className={styles['home-hero__subtitle']}>
          {subtitle}
        </Typography>
        <Typography color='white-100' variant='bodyText' weight='regular' className={styles['home-hero__note']}>
          {note}
        </Typography>
      </div>
      <HeroItems />
    </HeroWrapper>
  );
};
