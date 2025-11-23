import styles from './MainLayout.module.scss';
import { Outlet } from 'react-router-dom';
import { DonateWidget, Footer } from '@/widgets';

export const MainLayout = () => {
  return (
    <div className={styles.layout}>
      <DonateWidget />
      <div className={styles.layout__content}>
        <Outlet />
      </div>
      <Footer />
    </div>
  );
};
