import styles from './AboutHero.module.scss';
import { useAboutHero } from '../model';
import { Container, Typography } from '@/shared/ui';

export const AboutHero = () => {
  const { media_item, title, subtitle } = useAboutHero();
  return (
    <section className={styles['about-hero']} style={{ backgroundImage: `url(${media_item})` }}>
      <Container>
        <div className={styles['about-hero__content']}>
          <Typography color='white-100' variant='h1' weight='bold'>
            {title}
          </Typography>
          <Typography color='white-100' variant='h5' weight='regular' className={styles['about-home__description']}>
            {subtitle}
          </Typography>
        </div>
      </Container>
    </section>
  );
};
