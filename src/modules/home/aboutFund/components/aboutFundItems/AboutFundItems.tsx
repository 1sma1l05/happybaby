import styles from './AboutFundItems.module.scss';
import { AboutFundItem } from './AboutFundItem';
import { useAboutFund } from '../../model';

export const AboutFundItems = () => {
  const { missionAndGoals } = useAboutFund();

  return (
    <div className={styles['about-fund__items']}>
      <AboutFundItem aboutFundItem={missionAndGoals.aboutFund} slug='about-fund' />
      <AboutFundItem aboutFundItem={missionAndGoals.mission} slug='mission' />
      <AboutFundItem aboutFundItem={missionAndGoals.goals} slug='goals' />
    </div>
  );
};
