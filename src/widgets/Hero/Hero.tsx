import styles from './Hero.module.scss';
import { Container, Typography } from '@/shared/ui';

export const Hero = () => {
  return (
    <section className={styles.hero}>
      <Container className={styles.hero__container}>
        <div className={styles.hero__content}>
          <Typography variant='h1' className={styles.hero__title}>
            Радость ребенка
          </Typography>
          <Typography variant='bodyText1' className={styles.hero__description}>
            Дарим радость, надежду и будущее детям с особенностями развития и их
            семьям
          </Typography>
        </div>
      </Container>
    </section>
  );
};
