import { ProjectDetailsFundraising, ProjectDetailsHero, ProjectDetailsSlider } from '../view';
import styles from './ProjectDetailsPage.module.scss';

export const ProjectDetailsPage = () => {
  return <div className={styles['project-details-page']}>
    <ProjectDetailsHero />
    <ProjectDetailsFundraising />
    <ProjectDetailsSlider />
  </div>;
};
