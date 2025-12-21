import styles from './ProjectDetailsHero.module.scss';
import { useProjectDetailsHero } from '../model/useProjectDetailsHero';
import { Container, Typography } from '@/shared/ui';

export const ProjectDetailsHero = () => {
  const { media_item, title, note, subtitle } = useProjectDetailsHero();
  return (
    <section className={styles['project-details-hero']} style={{ backgroundImage: `url(${media_item})` }}>
      <Container>
        <div className={styles['project-details-hero__content']}>
          <Typography variant='h4' weight='semibold' className={styles['project-details-hero__subtitle']}>
            {note}
          </Typography>
          <Typography variant='h1' weight='bold' className={styles['project-details-hero__title']}>
            {title}
          </Typography>
          <Typography variant='h5' weight='regular' className={styles['project-details-hero__text']}>
            {subtitle}
          </Typography>
        </div>
      </Container>
    </section>
  );
};
