import styles from './AboutFundItems.module.scss';
import { AboutFundItem } from './AboutFundItem';
import { useAboutFund } from '../../model';

export const AboutFundItems = () => {
  const { aboutFundItems } = useAboutFund();
  return (
    <div className={styles['about-fund__items']}>
      {aboutFundItems.map((item) => (
        <AboutFundItem {...item} />
      ))}
    </div>
  );
};
