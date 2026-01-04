import styles from './AboutPage.module.scss';
import { AboutEmployees, AboutFoundationDocuments, AboutHero, AboutMediaContacts, AboutFundItems } from '@/modules/about';

export const AboutPage = () => {
  return (
    <div className={styles['about-page']}>
      <AboutHero />
      <AboutFundItems />
      <AboutEmployees />
      <AboutFoundationDocuments />
      <AboutMediaContacts />
    </div>
  );
};
