import styles from './HeroBlock.module.scss';
import { useProjectsHero } from '../../model';
import { Typography } from '@/shared/ui';
import projectsHeroBlock from '@/shared/assets/images/projects-hero-block.jpg';

export const HeroBlock = () => {
  const { description } = useProjectsHero();
  return (
    <section className={styles['projects-hero__block']}>
      <div className={styles['projects-hero__block-image']}>
        <img src={projectsHeroBlock} alt='image' />
      </div>
      <Typography color='white-100' variant='h5' weight='regular' className={styles['projects-hero__block-text']}>
        {description}
      </Typography>
    </section>
  );
};
