import styles from './HomeHero.module.scss';
import { HeroItems } from '../components';
import { useHero } from '../model';
import { Container, Typography } from '@/shared/ui';

export const HomeHero = () => {
  const { hero } = useHero();
  return (
    <section className={styles['home-hero']} style={{ backgroundImage: `url(${hero.media_item})` }}>
      <Container className={styles['home-hero__container']}>
        <div className={styles['home-hero__content']}>
          <Typography color='white-100' variant='h1' weight='bold' className={styles['home-hero__title']}>
            {hero.title}
          </Typography>
          <Typography color='white-100' variant='h5' weight='regular' className={styles['home-hero__description']}>
            {hero.subtitle}
          </Typography>
        </div>
        <HeroItems />
      </Container>
    </section>
  );
};
