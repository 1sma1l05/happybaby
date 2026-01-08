import styles from './MainLayout.module.scss';
import { Outlet, useLocation } from 'react-router-dom';
import { Suspense, useEffect, useState } from 'react';
import { DonateDetailsModal, DonateWidget, Footer, Header, Loader } from '@/components';

export const MainLayout = () => {
  const { pathname } = useLocation();
  const [modal, setModal] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const handleToggle = () => {
    setIsMenuOpen((prev) => !prev);
  };

  useEffect(() => {
    window.scrollTo({
      top: 0,
      left: 0,
      behavior: 'instant',
    });
  }, [pathname])

  const toggleModal = () => {
    setModal(!modal);
  };

  useEffect(() => {
    if (modal || isMenuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
  }, [modal, isMenuOpen]);

  return (
    <div className={styles.layout}>
      <Header isMenuOpen={isMenuOpen} handleToggle={handleToggle} toggleModal={toggleModal} />
      <Suspense fallback={<Loader />}>
        <div className={styles.layout__content}>
          {/* <DonateWidget isMenuOpen={isMenuOpen} toggleModal={toggleModal} /> */}
          <Outlet />
          {modal && <DonateDetailsModal toggleModal={toggleModal} />}
        </div>
        <Footer />
      </Suspense>
    </div>
  );
};
