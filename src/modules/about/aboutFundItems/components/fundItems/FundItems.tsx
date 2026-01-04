import styles from './FundItems.module.scss';
import { FundItem } from './FundItem';
import { useAboutFundItems } from '../../model';
import aboutFundImageSecond from '@/shared/assets/images/about-fund__img-second.jpg';
import aboutFundImageFourth from '@/shared/assets/images/about-fund__img-fourth.jpg';

export const FundItems = () => {
  const { aboutFundItems } = useAboutFundItems();

  return (
    <div className={styles['about-fund-item__items']}>
      <FundItem fundItem={aboutFundItems.mission} slug='mission' fallbackImages={[aboutFundImageSecond]} />
      <FundItem fundItem={aboutFundItems.goals} slug='goals' fallbackImages={[aboutFundImageFourth]} />
    </div>
  );
};
