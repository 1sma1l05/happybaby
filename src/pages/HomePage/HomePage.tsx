import styles from './HomePage.module.scss';
import { Hero } from '@/widgets';

export const HomePage = () => {
  return (
    <div className={styles.home}>
      <Hero />
    </div>
  );
};
