import styles from './Content.module.scss';
import { SocialMediaLinks } from './components';
import { useNavigate } from 'react-router';
import { MainLogo } from '@/shared/assets';
import { breakpoints, useMediaQuery } from '@/shared/lib';

export const Content = () => {
  const isMobile = useMediaQuery(breakpoints.mobile);
  const navigate = useNavigate();

  return (
    <div className={styles['footer__content']}>
      <MainLogo className={styles['footer__main-logo']} onClick={() => navigate('/')} />
      {!isMobile && <SocialMediaLinks />}
    </div>
  );
};
