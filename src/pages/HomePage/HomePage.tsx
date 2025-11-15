import styles from './HomePage.module.scss';
import { AboutFund, Hero } from '@/widgets';

export const HomePage = () => {
  return (
    <div className={styles.home}>
      <Hero />
      <AboutFund />
    </div>
  );
};
