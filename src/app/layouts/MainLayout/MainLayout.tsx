import styles from './MainLayout.module.scss';
import { Outlet } from 'react-router-dom';
import { Suspense, useEffect, useState } from 'react';
import { Footer, Header } from '@/modules';
import { DonateDetailsModal, DonateWidget } from '@/shared/ui';

export const MainLayout = () => {
  const [modal, setModal] = useState(false);

  const toggleModal = () => {
    setModal(!modal);
  };

  useEffect(() => {
    if (modal) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
  }, [modal]);

  return (
    <div className={styles.layout}>
      {/* <DonateWidget toggleModal={toggleModal} /> */}
      <Header toggleModal={toggleModal} />
      <div className={styles.layout__content}>
        <Suspense fallback={<div>Loading...</div>}>
          <Outlet />
        </Suspense>
      </div>
      <Footer />
      {/* {modal && <DonateDetailsModal toggleModal={toggleModal} />} */}
    </div>
  );
};
