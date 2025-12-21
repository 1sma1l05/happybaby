import styles from './AboutPage.module.scss';
import { AboutEmployees, AboutFoundationDocuments, AboutHero, AboutMediaContacts, AboutOurStory } from '@/modules/about';

export const AboutPage = () => {
  return (
    <div className={styles['about-page']}>
      <AboutHero />
      <AboutOurStory />
      <AboutEmployees />
      <AboutFoundationDocuments />
      <AboutMediaContacts />
    </div>
  );
};
