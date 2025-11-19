import styles from './MainLayout.module.scss';
import { Outlet } from 'react-router-dom';
import { Footer, Header } from '@/widgets';

export const MainLayout = () => {
  return (
    <div className={styles.layout}>
      <Header />
      <Outlet />
      <Footer />
    </div>
  );
};
