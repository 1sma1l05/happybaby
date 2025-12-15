import styles from './AboutPage.module.scss';
import { AboutOurStory, AboutEmployees, AboutFoundationDocuments, AboutMediaContacts } from '../view';
import { AboutHero } from '../view/aboutHero/AboutHero';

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
