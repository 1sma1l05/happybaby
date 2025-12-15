import styles from './HomePage.module.scss';
import { HomeAboutFund, HomeFaq, HomeHero, HomeKeyPrograms, HomePartners } from '../view';
import { fakeDataAboutFund, fakeDataFaq, fakeDataKeyPrograms, fakeDataPartners } from '../model/fakeDatas';

export const HomePage = () => {
  return (
    <div className={styles['home-page']}>
      <HomeHero />
      <HomeAboutFund aboutFund={fakeDataAboutFund} />
      <HomeKeyPrograms keyPrograms={fakeDataKeyPrograms} />
      <HomePartners partners={fakeDataPartners} />
      <HomeFaq faq={fakeDataFaq}/>
    </div>
  );
};
