import styles from './AboutPage.module.scss';
import { AboutEmployees, AboutFoundationDocuments, AboutHero, AboutMediaContacts, MissionAndGoals } from '@/modules/about';

export const AboutPage = () => {
  return (
    <div className={styles['about-page']}>
      <AboutHero />
      <MissionAndGoals />
      <AboutEmployees />
      <AboutFoundationDocuments />
      <AboutMediaContacts />
    </div>
  );
};
