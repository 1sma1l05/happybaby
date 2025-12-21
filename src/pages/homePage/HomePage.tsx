import styles from './HomePage.module.scss';
import { HomeAboutFund, HomeFaq, HomeHero, HomeKeyPrograms, HomePartners } from '@/modules/home';

export const HomePage = () => {
  return (
    <div className={styles['home-page']}>
      <HomeHero />
      <HomeAboutFund />
      <HomeKeyPrograms />
      <HomePartners />
      <HomeFaq />
    </div>
  );
};
