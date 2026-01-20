import styles from './MainLayout.module.scss';
import { Outlet } from 'react-router-dom';
import classNames from 'classnames';
import { Suspense } from 'react';
import { Footer, Header, Loader } from '@/components';
import { useScrollTop } from '@/shared/lib/useScrollToTop';

export const MainLayout = () => {
  useScrollTop();

  return (
    <div className={styles.layout}>
      <Header />
      <Suspense fallback={<Loader />}>
        <main className={classNames(styles['layout__content'])}>
          <Outlet />
        </main>
        <Footer />
      </Suspense>
    </div>
  );
};
