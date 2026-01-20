import styles from './Content.module.scss';
import { SocialMediaLinks } from './components';
import { MainLogo } from '@/shared/assets';
import { breakpoints, useMediaQuery } from '@/shared/lib';

export const Content = () => {
  const isMobile = useMediaQuery(breakpoints.mobile);

  return (
    <div className={styles['footer__content']}>
      <MainLogo className={styles['footer__main-logo']} />
      {!isMobile && <SocialMediaLinks />}
    </div>
  );
};
