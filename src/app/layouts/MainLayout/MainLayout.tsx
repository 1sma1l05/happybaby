import styles from './MainLayout.module.scss';
import { Outlet } from 'react-router-dom';
import { Footer } from '@/widgets';

export const MainLayout = () => {
  return (
    <div className={styles.layout}>
      header
      <Outlet />
      <Footer />
    </div>
  );
};
