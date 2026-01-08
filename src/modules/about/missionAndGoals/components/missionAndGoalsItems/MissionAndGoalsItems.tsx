import styles from './MissionAndGoalsItems.module.scss';
import { MissionAndGoalsItem } from './MissionAndGoalsItem';
import { useMissionAndGoals } from '../../model';
import missionAndGoalsImageSecond from '@/shared/assets/images/about-mission-and-goals-image-second.jpg';
import missionAndGoalsImageFourth from '@/shared/assets/images/about-mission-and-goals-image-fourth.jpg';

export const MissionAndGoalsItems = () => {
  const { missionAndGoals } = useMissionAndGoals();
  return (
    <div className={styles['about-fund-item__items']}>
      <MissionAndGoalsItem aboutItem={missionAndGoals.mission} slug='mission' fallbackImages={[missionAndGoalsImageSecond]} />
      <MissionAndGoalsItem aboutItem={missionAndGoals.goals} slug='goals' fallbackImages={[missionAndGoalsImageFourth]} />
    </div>
  );
};
