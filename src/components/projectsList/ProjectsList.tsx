import styles from './ProjectsList.module.scss';
import { ProjectType } from '@/shared/types';
import { ProjectsCard } from '@/shared/ui';

interface ProjectsListProps {
  projects: ProjectType[];
}

export const ProjectsList = ({ projects }: ProjectsListProps) => {
  return (
    <div className={styles['projects-list']}>
      {projects.map((item, index) => (
        <ProjectsCard key={index} projectsItem={item} />
      ))}
    </div>
  );
};
