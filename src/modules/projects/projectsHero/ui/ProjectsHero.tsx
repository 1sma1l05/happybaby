import styles from './ProjectsHero.module.scss';
import { HeroBlock } from '../components';
import { useProjectsHero } from '../model';
import { Container, Typography } from '@/shared/ui';

export const ProjectsHero = () => {
  const { heroData } = useProjectsHero();
  return (
    <section className={styles['projects-hero']} style={{ backgroundImage: `url(${heroData.media_item})` }}>
      <Container className={styles['projects-hero__container']}>
        <div className={styles['projects-hero__content']}>
          <Typography color='white-100' variant='h1' weight='bold' className={styles['projects-hero__title']}>
            {heroData.title}
          </Typography>
          <Typography color='white-100' variant='h5' weight='regular' className={styles['projects-hero__text']}>
            {heroData.subtitle}
          </Typography>
        </div>
        <HeroBlock />
      </Container>
    </section>
  );
};
