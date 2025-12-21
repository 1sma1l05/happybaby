import styles from './HeroBlock.module.scss';
import { useProjectsHero } from '../../model';
import { Typography } from '@/shared/ui';

export const HeroBlock = () => {
  const { heroBlockData } = useProjectsHero();
  return (
    <section className={styles['projects-hero__block']}>
      <div className={styles['projects-hero__block-image']}>
        <img src={heroBlockData.image} alt='image' />
      </div>
      <Typography color='white-100' variant='h5' weight='regular' className={styles['projects-hero__block-text']}>
        {heroBlockData.text}
      </Typography>
    </section>
  );
};
