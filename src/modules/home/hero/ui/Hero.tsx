import styles from './Hero.module.scss';
import { useHero } from '../model';
import { HeroItems } from '../components';
import { Typography } from '@/shared/ui';
import { HeroWrapper } from '@/components';

export const Hero = () => {
  const { background, title, subtitle, note } = useHero();

  return (
    <HeroWrapper heroType='primary' heroPage='home' background={background}>
      <div className={styles['home-hero__content']}>
        {title && (
          <Typography
            color='white-100'
            variant='h1'
            weight='bold'
            className={styles['home-hero__title']}>
            {title}
          </Typography>
        )}
        {subtitle && (
          <Typography
            color='white-100'
            variant='h5'
            weight='regular'
            className={styles['home-hero__subtitle']}>
            {subtitle}
          </Typography>
        )}
        {note && (
          <Typography
            color='white-100'
            variant='bodyText'
            weight='regular'
            className={styles['home-hero__note']}>
            {note}
          </Typography>
        )}
      </div>
      <HeroItems />
    </HeroWrapper>
  );
};
