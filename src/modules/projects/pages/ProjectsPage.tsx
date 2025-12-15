import styles from './ProjectsPage.module.scss';
import { ProjectsHero } from '../view';
import { ProjectsMain } from '../view/projectsMain/ProjectsMain';

export const ProjectsPage = () => {
  return (
    <div className={styles['projects-page']}>
      <ProjectsHero />
      <ProjectsMain />
    </div>
  );
};
