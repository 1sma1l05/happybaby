import styles from './ProjectDetailsPage.module.scss';
import {
  ProjectDetailsMedical,
  ProjectDetailsFundraising,
  ProjectDetailsHero,
  ProjectDetailsResults,
  ProjectDetailsSlider,
  ProjectDetailsVideo,
  ProjectDetailsRelated,
} from '@/modules/projectDetails';

export const ProjectDetailsPage = () => {
  return (
    <div className={styles['project-details-page']}>
      <ProjectDetailsHero />
      <ProjectDetailsFundraising />
      <ProjectDetailsSlider />
      <ProjectDetailsResults />
      <ProjectDetailsMedical />
      <ProjectDetailsVideo />
      <ProjectDetailsRelated />
    </div>
  );
};
