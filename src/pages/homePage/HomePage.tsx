import styles from './HomePage.module.scss';
import { AboutFund, Faq, Hero, KeyPrograms, Partners } from '@/widgets';

export const HomePage = () => {
  return (
    <div className={styles.home}>
      <Hero />
      <AboutFund />
      <KeyPrograms />
      <Partners />
      <Faq />
    </div>
  );
};
