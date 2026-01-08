import styles from './AboutFundItems.module.scss';
import { AboutFundItem } from './AboutFundItem';
import { useAboutFund } from '../../model';
import missionAndGoalsImageFirst from '@/shared/assets/images/about-mission-and-goals-image-first.jpg';
import missionAndGoalsImageSecond from '@/shared/assets/images/about-mission-and-goals-image-second.jpg';
import missionAndGoalsImageThird from '@/shared/assets/images/about-mission-and-goals-image-third.jpg';
import missionAndGoalsImageFourth from '@/shared/assets/images/about-mission-and-goals-image-fourth.jpg';

export const AboutFundItems = () => {
  const { missionAndGoals } = useAboutFund();

  return (
    <div className={styles['about-fund__items']}>
      <AboutFundItem aboutFundItem={missionAndGoals.aboutFund} slug='about-fund' fallbackImages={[{ photo: missionAndGoalsImageFirst }]} />
      <AboutFundItem aboutFundItem={missionAndGoals.mission} slug='mission' fallbackImages={[{ photo: missionAndGoalsImageSecond }]} />
      <AboutFundItem aboutFundItem={missionAndGoals.goals} slug='goals' fallbackImages={[{ photo: missionAndGoalsImageThird }, { photo: missionAndGoalsImageFourth }]} />
    </div>
  );
};
