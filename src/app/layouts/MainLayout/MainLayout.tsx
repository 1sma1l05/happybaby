import styles from './MainLayout.module.scss';
import { Outlet } from 'react-router-dom';
import { useEffect, useState } from 'react';
import { DonateDetailsModal, DonateWidget, Footer, Header } from '@/widgets';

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
      <DonateWidget toggleModal={toggleModal} />
      <Header toggleModal={toggleModal} />
      <div className={styles.layout__content}>
        <Outlet />
      </div>
      <Footer />
      {modal && <DonateDetailsModal toggleModal={toggleModal} />}
    </div>
  );
};
