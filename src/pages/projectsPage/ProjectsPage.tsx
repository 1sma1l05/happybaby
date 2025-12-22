import styles from './ProjectsPage.module.scss';
import { ProjectsHero, ProjectsMain } from '@/modules/projects';

export const ProjectsPage = () => {
  return (
    <div className={styles['projects-page']}>
      <ProjectsHero />
      <ProjectsMain />
    </div>
  );
};
