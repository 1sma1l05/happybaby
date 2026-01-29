import styles from './KeyPrograms.module.scss';
import { useNavigate } from 'react-router';
import { ProjectType } from '@/shared/types';
import { useLocalized } from '@/shared/lib/i18n/useLocalized';
import { Button, Typography } from '@/shared/ui';
import { endpoints } from '@/shared/api/endpoints';

interface KeyProgramsItemProps {
  keyProgramsItem: ProjectType;
}

export const KeyProgramsItem = ({ keyProgramsItem }: KeyProgramsItemProps) => {
  const navigate = useNavigate();
  const { tField } = useLocalized();
  const title = tField(keyProgramsItem, 'title');
  const { photo, slug } = keyProgramsItem;

  const navigateToDetails = () => {
    navigate(endpoints.projects.projectsDetails(slug));
  };

  return (
    <div className={styles['key-programs-item']}>
      <div className={styles['key-programs-item__background-wrapper']}>
        <img src={photo} alt='image' className={styles['key-programs-item__background']} />
      </div>
      <Typography
        color='white-100'
        variant='h4'
        weight='bold'
        className={styles['key-programs-item__title']}>
        {title}
      </Typography>
      <Button
        type='details'
        className={styles['key-programs-item__button']}
        onClick={navigateToDetails}
      />
    </div>
  );
};
