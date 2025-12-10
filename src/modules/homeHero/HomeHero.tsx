import styles from './HomeHero.module.scss';
import { HeroCard } from './components/HeroCard';
import { Container, Typography } from '@/shared/ui';
import { useResponsiveVariant } from '@/shared/lib/media/getResponsiveVariant';

export const HomeHero = () => {
  return (
    <section className={styles.hero}>
      <Container className={styles.hero__container}>
        <div className={styles.hero__content}>
          <Typography variant={useResponsiveVariant('h1', 'h1', 'h1')} weight='bold' className={styles.hero__title}>
            Радость ребенка
          </Typography>
          <Typography variant={useResponsiveVariant('bodyText1', 'bodyText2', 'section')} weight='regular' className={styles.hero__description}>
            Дарим радость, надежду и будущее
            <br /> детям с особенностями развития и их семьям
          </Typography>
        </div>
      </Container>
      <HeroCard />
    </section>
  );
};
