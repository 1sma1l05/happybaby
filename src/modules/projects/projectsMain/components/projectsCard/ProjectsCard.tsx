import styles from './ProjectsCard.module.scss';
import { useNavigate } from 'react-router-dom';
import { endpoints } from '@/shared/api/endpoints';
import { ProjectType } from '@/shared/types';
import { useLocalized } from '@/shared/lib/i18n/useLocalized';
import { Typography, Button } from '@/shared/ui';

interface ProjectsCardProps {
  projectsItem: ProjectType;
}

export const ProjectsCard = ({ projectsItem }: ProjectsCardProps) => {
  const navigate = useNavigate();
  const { photo, slug } = projectsItem;
  const { tField } = useLocalized();
  const title = tField(projectsItem, 'title');
  const description = tField(projectsItem, 'description');

  const navigateToDetails = () => {
    navigate(endpoints.projects.projectsDetails(slug));
  };

  return (
    <div className={styles['projects-card']}>
      <div className={styles['projects-card__image']}>
        <img src={photo} alt='image' />
      </div>
      <div className={styles['projects-card__text']}>
        {title && (
          <Typography
            color='gray-950'
            variant='h4'
            weight='semibold'
            className={styles['projects-card__title']}>
            {title}
          </Typography>
        )}
        {description && (
          <Typography
            color='gray-950'
            variant='h5'
            weight='regular'
            className={styles['projects-card__description']}>
            {description}
          </Typography>
        )}
      </div>
      <Button
        type='details'
        onClick={navigateToDetails}
        className={styles['projects-card__button']}
      />
    </div>
  );
};
