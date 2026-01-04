import styles from './HomeHero.module.scss';
import { HeroItems } from '../components';
import { useHero } from '../model';
import { Typography } from '@/shared/ui';
import heroBackground from '@/shared/assets/images/hero-background.jpg';
import { HeroWrapper } from '@/components';

export const HomeHero = () => {
  const { hero, title, subtitle, note } = useHero();

  return (
    <HeroWrapper type='primary' background={hero.media_item ? hero.media_item : heroBackground}>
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
  )
};
