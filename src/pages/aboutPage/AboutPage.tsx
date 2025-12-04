import styles from './AboutPage.module.scss';
import { Employees, FoundationDocuments, MediaContacts, OurStory } from "@/widgets";

export const AboutPage = () => {
  return <div className={styles['about-page']}>
    <OurStory />
    <Employees />
    <FoundationDocuments />
    <MediaContacts />
  </div>;
};
