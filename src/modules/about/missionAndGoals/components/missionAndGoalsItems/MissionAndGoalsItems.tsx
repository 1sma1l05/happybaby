import styles from './MissionAndGoalsItems.module.scss';
import { useMissionAndGoals } from '../../model';
import { AboutFundItem } from '@/modules/home/aboutFund/components';
import missionAndGoalsImageThird from '@/shared/assets/images/about-mission-and-goals-image-third.jpg';
import missionAndGoalsImageFourth from '@/shared/assets/images/about-mission-and-goals-image-fourth.jpg';
import missionAndGoalsImageSecond from '@/shared/assets/images/about-mission-and-goals-image-second.jpg';

export const MissionAndGoalsItems = () => {
  const { missionAndGoals } = useMissionAndGoals();
  return (
    <div className={styles['about-fund__items']}>
      <AboutFundItem
        aboutFundItem={missionAndGoals.mission}
        slug='mission'
        fallbackImages={[{ photo: missionAndGoalsImageSecond }]}
      />
      <AboutFundItem
        aboutFundItem={missionAndGoals.goals}
        slug='goals'
        fallbackImages={[
          { photo: missionAndGoalsImageThird },
          { photo: missionAndGoalsImageFourth },
        ]}
      />
    </div>
  );
};
