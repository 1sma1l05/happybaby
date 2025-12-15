import styles from './projectsList.module.scss';
import { useState } from 'react';
import { breakpoints, useMediaQuery } from '@/shared/lib';
import { Project } from '@/shared/types/project';
import { Button, CardPrimary } from '@/shared/ui';

interface ProjectsListProps {
  projects: Project[];
}

export const ProjectsList = ({ projects }: ProjectsListProps) => {
  const isMobile = useMediaQuery(breakpoints.mobile);
  const [isShowAll, setIsShowAll] = useState(false);

  const showMore = () => {
    setIsShowAll(!isShowAll);
  };

  return (
    <section className={styles['projects-list']}>
      <div className={styles['projects-list__items']}>
        {projects.slice(0, isMobile ? (isShowAll ? projects.length : 4) : projects.length).map((item, index) => (
          <CardPrimary key={index} {...item} />
        ))}
      </div>

      {isMobile && <Button type='showMore' className={styles['projects-list__button']} onClick={showMore} isShowMore={isShowAll} fullWidth />}
    </section>
  );
};
