import styles from './AboutPage.module.scss';
import { AboutTeam, AboutDocuments, AboutHero, AboutContacts, MissionAndGoals } from '@/modules/about';

export const AboutPage = () => {
  return (
    <div className={styles['about-page']}>
      <AboutHero />
      <MissionAndGoals />
      <AboutTeam />
      <AboutDocuments />
      <AboutContacts />
    </div>
  );
};
