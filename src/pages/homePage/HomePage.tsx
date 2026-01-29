import styles from './HomePage.module.scss';
import { AboutFund, Hero, Faq, KeyPrograms, Partners } from '@/modules/home';

export const HomePage = () => {
  return (
    <div className={styles['home-page']}>
      <Hero />
      <AboutFund />
      <KeyPrograms />
      <Partners />
      <Faq />
    </div>
  );
};
