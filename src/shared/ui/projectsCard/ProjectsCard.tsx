import styles from './ProjectsCard.module.scss';
import { useNavigate } from 'react-router-dom';
import { Typography, Button } from '@/shared/ui';
import { ProjectType } from '@/shared/types';
import { useLocalized } from '@/shared/lib/i18n/useLocalized';
import { env } from '@/shared/config';

interface ProjectsCardProps {
  projectsItem: ProjectType;
}

export const ProjectsCard = ({ projectsItem }: ProjectsCardProps) => {
  const navigate = useNavigate();
  const { id, photo, slug } = projectsItem;
  const { tField, lang } = useLocalized();
  const title = tField(projectsItem, 'title');
  const description = tField(projectsItem, 'description');

  const navigateToProjectsDetails = () => {
    navigate(`/projects/${slug}`);
  };

  return (
    <div className={styles['projects-card']}>
      <div className={styles['projects-card__image']}>
        <img src={env.MEDIA_BASE_URL + photo} alt='image' />
      </div>
      <Typography color='gray-950' variant='h4' weight='semibold' className={styles['projects-card__title']} truncate={lang === 'ru' ? 32 : 40}>
        {title}
      </Typography>
      <Typography color='gray-950' variant='h5' weight='regular' className={styles['projects-card__text']} truncate={lang === 'ru' ? 65 : 90}>
        {description}
      </Typography>
      <Button type='details' onClick={navigateToProjectsDetails} className={styles['projects-card__button']} />
    </div>
  );
};
