import styles from './ProjectsList.module.scss';
import { useState } from 'react';
import { ProjectType } from '@/shared/types';
import { Button, ProjectsCard } from '@/shared/ui';
import { breakpoints, useMediaQuery } from '@/shared/lib';

interface ProjectsListProps {
  projects: ProjectType[]
}

export const ProjectsList = ({ projects }: ProjectsListProps) => {
  const isMobile = useMediaQuery(breakpoints.mobile);
  const initialCountVisible = isMobile ? 4 : 6;
  const [visibleCount, setVisibleCount] = useState(initialCountVisible);

  const showAll = () => {
    setVisibleCount(projects.length)
  }

  return (
    <div className={styles['projects']}>
      <div className={styles['projects__list']}>
        {projects.slice(0, visibleCount).map((item, index) => (
          <ProjectsCard key={index} projectsItem={item} />
        ))}
      </div>
      {projects.length > visibleCount && <Button type='showMore' onClick={showAll} className={styles['projects__button']} />}
    </div>
  );
};
