import styles from './ProjectDetailsPage.module.scss';
import { MedicalConclusionSlider, ProjectDetailsFundraising, ProjectDetailsHero, ProjectDetailsResults, ProjectDetailsSlider, ProjectDetailsVideo, RelatedProjects } from '../view';

export const ProjectDetailsPage = () => {
  return (
    <div className={styles['project-details-page']}>
      <ProjectDetailsHero />
      <ProjectDetailsFundraising />
      <ProjectDetailsSlider />
      <ProjectDetailsResults />
      <MedicalConclusionSlider />
      <ProjectDetailsVideo />
      <RelatedProjects />
    </div>
  );
};
