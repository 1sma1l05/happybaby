import styles from './Team.module.scss';
import { useTeam } from '../../model';
import { Typography } from '@/shared/ui';
import { TeamItemType } from '@/modules/about/aboutTeam/model/types';

interface TeamItemProps {
  teamItem: TeamItemType
}

export const TeamItem = ({ teamItem }: TeamItemProps) => {
  const { tField } = useTeam();
  const role = tField(teamItem, 'role');
  const bio = tField(teamItem, 'bio');
  const { photo, full_name } = teamItem;
  return (
    <div className={styles['team-item']}>
      <div className={styles['team-item__image']}>
        <img src={photo} alt='img' />
      </div>
      {full_name && (
        <Typography color='gray-950' variant='h4' weight='semibold' align='center' className={styles['team-item__fullname']}>
          {full_name}
        </Typography>
      )}
      {role && (
        <Typography color='gray-950' variant='h5' weight='regular' align='center' className={styles['team-item__role']}>
          {role}
        </Typography>
      )}
      {bio && (
        <Typography color='gray-950' variant='h5' weight='regular' align='center' className={styles['team-item__bio']}>
          {bio}
        </Typography>
      )}
    </div>
  );
};
