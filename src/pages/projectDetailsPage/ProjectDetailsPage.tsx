import styles from './ProjectDetailsPage.module.scss';
import {
  ProjectDetailsMedical,
  ProjectDetailsFundraising,
  ProjectsDetailsHero,
  ProjectDetailsResults,
  ProjectDetailsSlider,
  ProjectDetailsVideo,
  ProjectDetailsRelated,
} from '@/modules/projectDetails';

export const ProjectDetailsPage = () => {
  return (
    <div className={styles['project-details-page']}>
      <ProjectsDetailsHero />
      {/* <ProjectDetailsFundraising />
      <ProjectDetailsSlider />
      <ProjectDetailsResults />
      <ProjectDetailsMedical />
      <ProjectDetailsVideo />
      <ProjectDetailsRelated /> */}
    </div>
  );
};
