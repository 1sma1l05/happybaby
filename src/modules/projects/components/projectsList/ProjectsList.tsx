import styles from './ProjectsList.module.scss';
import { ProjectsCard } from '../projectsCard/ProjectsCard';
import { Button } from '@/shared/ui';
import { Project } from '@/shared/types';

interface ProjectsListProps {
  projects: Project[];
}

export const ProjectsList = ({ projects }: ProjectsListProps) => {
  return (
    <div className={styles['projects-list-wrapper']}>
      <div className={styles['projects-list']}>
        {projects.map((item, index) => (
          <ProjectsCard key={index} projectsCard={item} />
        ))}
      </div>
      <Button type='showMore' className={styles['projects-list__button']} fullWidth />
    </div>
  );
};
