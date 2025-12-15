import styles from './HomeHero.module.scss';
import { Container, Typography } from '@/shared/ui';
import { HeroItems } from './components/HeroItems';

export const HomeHero = () => {
  return (
    <section className={styles['home-hero']}>
      <Container className={styles['home-hero__container']}>
        <div className={styles['home-hero__content']}>
          <Typography color='white-100' variant='h1' weight='bold' className={styles['home-hero__title']}>Радость ребенка</Typography>
          <Typography color='white-100' variant='h5' weight='regular' className={styles['home-hero__description']}>
            Дарим радость, надежду и будущее<br /> детям с особенностями развития и их семьям
          </Typography>
        </div>
        <HeroItems />
      </Container>
    </section>
  );
};
