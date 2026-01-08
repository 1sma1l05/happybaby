import styles from './ProjectsHero.module.scss';
import { HeroBlock } from '../components';
import { useProjectsHero } from '../model';
import { Typography } from '@/shared/ui';
import { HeroWrapper } from '@/components';
import projectsHeroBlock from '@/shared/assets/images/projects-hero-block.jpg';

export const ProjectsHero = () => {
  const { projectsHero, name, description } = useProjectsHero();

  return (
    <HeroWrapper heroType='primary' heroPage='projects' background={projectsHero.cover ? projectsHero.cover : projectsHeroBlock}>
      <div className={styles['projects-hero__content']}>
        <Typography color='white-100' variant='h1' weight='bold' className={styles['projects-hero__name']}>
          {name}
        </Typography>
        <Typography color='white-100' variant='h5' weight='regular' className={styles['projects-hero__description']}>
          {description}
        </Typography>
      </div>
      <HeroBlock />
    </HeroWrapper>
  );
};
