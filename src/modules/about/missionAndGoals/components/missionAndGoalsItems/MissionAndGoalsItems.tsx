import styles from './MissionAndGoalsItems.module.scss';
import { useMissionAndGoals } from '../../model';
import { AboutFundItem } from '@/modules/home/aboutFund/components';

export const MissionAndGoalsItems = () => {
  const { missionAndGoals } = useMissionAndGoals();
  return (
    <div className={styles['about-fund__items']}>
      <AboutFundItem aboutFundItem={missionAndGoals.mission} slug='mission' />
      <AboutFundItem aboutFundItem={missionAndGoals.goals} slug='goals' />
    </div>
  );
};
