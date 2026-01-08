import styles from './ProjectsHero.module.scss';
import { HeroBlock } from '../components';
import { Typography } from '@/shared/ui';
import { HeroWrapper } from '@/components';
import { useProjectsHero } from '../model';

export const ProjectsHero = () => {
  const { background, name, description } = useProjectsHero();
  return (
    <HeroWrapper heroType='primary' heroPage='projects' background={background}>
      <div className={styles['projects-hero__content']}>
        <Typography color='white-100' variant='h1' weight='bold'>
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
