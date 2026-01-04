import styles from './AboutFundItems.module.scss';
import { AboutFundItem } from './AboutFundItem';
import { useHomeAboutFund } from '../../model';
import aboutFundImageFirst from '@/shared/assets/images/about-fund__img-first.jpg';
import aboutFundImageSecond from '@/shared/assets/images/about-fund__img-second.jpg';
import aboutFundImageThird from '@/shared/assets/images/about-fund__img-third.jpg';
import aboutFundImageFourth from '@/shared/assets/images/about-fund__img-fourth.jpg';

export const AboutFundItems = () => {
  const { aboutFundItems } = useHomeAboutFund();

  return (
    <div className={styles['about-fund__items']}>
      <AboutFundItem aboutFundItem={aboutFundItems.aboutFund} slug='about-fund' fallbackImages={[aboutFundImageFirst]} />
      <AboutFundItem aboutFundItem={aboutFundItems.mission} slug='mission' fallbackImages={[aboutFundImageSecond]} />
      <AboutFundItem aboutFundItem={aboutFundItems.goals} slug='goals' fallbackImages={[aboutFundImageThird, aboutFundImageFourth]} />
    </div>
  );
};
