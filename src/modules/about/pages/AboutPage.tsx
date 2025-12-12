import styles from './AboutPage.module.scss';
import { AboutOurStory, AboutEmployees, AboutFoundationDocuments, AboutMediaContacts } from "../view";

export const AboutPage = () => {
  return <div className={styles['about-page']}>
    <AboutOurStory />
    <AboutEmployees />
    <AboutFoundationDocuments />
    <AboutMediaContacts />
  </div>;
};
