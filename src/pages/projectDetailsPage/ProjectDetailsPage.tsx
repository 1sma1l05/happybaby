import styles from './ProjectDetailsPage.module.scss';
import { useParams } from 'react-router-dom';
import {
  ProjectDetailsFundraising,
  ProjectsDetailsHero,
  ProjectDetailsResults,
  ProjectDetailsSlider,
  ProjectDetailsRelated,
  ProjectDetailsMedical,
} from '@/modules/projectDetails/components';
import { useProjectDetails } from '@/modules/projectDetails/model';
import { useProjectDetailsMedia } from '@/modules/projectDetails/components/projectDetailsSlider/model';

export const ProjectDetailsPage = () => {
  const { slug } = useParams<{ slug: string }>();
  const { projectDetails } = useProjectDetails(slug ?? '');
  const { projectDetailsMedia } = useProjectDetailsMedia(slug ?? '');
  if (projectDetails) {
    return (
      <div className={styles['project-details-page']}>
        <ProjectsDetailsHero projectDetails={projectDetails} />
        <ProjectDetailsFundraising
          projectDetails={projectDetails}
          projectDetailsMedia={projectDetailsMedia}
        />
        <ProjectDetailsSlider projectDetailsMedia={projectDetailsMedia} />
        <ProjectDetailsResults projectDetails={projectDetails} />
        <ProjectDetailsMedical medicalList={projectDetails.is_document} />
        <ProjectDetailsRelated />
      </div>
    );
  }
};
