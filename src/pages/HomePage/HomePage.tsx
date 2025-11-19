import styles from './HomePage.module.scss';
import { AboutFund, Hero, KeyPrograms, Partners } from '@/widgets';

export const HomePage = () => {
  return (
    <div className={styles.home}>
      <Hero />
      <AboutFund />
      <KeyPrograms />
      <Partners />
    </div>
  );
};
