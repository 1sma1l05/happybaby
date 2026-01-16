import styles from './MainLayout.module.scss';
import { Outlet, useLocation } from 'react-router-dom';
import { Suspense, useEffect, useRef, useState } from 'react';
import { DonateDetailsModal, DonateWidget, Footer, Header, Loader } from '@/components';
import { paths } from '@/shared/consts';

export const MainLayout = () => {
  const [modal, setModal] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const { pathname } = useLocation();
  const hasScrolled = useRef(false);

  useEffect(() => {
    if (pathname.startsWith('/gallery/')) return;
    window.scrollTo({
      top: 0,
      left: 0,
      behavior: 'instant',
    });
  }, [pathname]);

  const handleToggle = () => {
    setIsMenuOpen((prev) => !prev);
  };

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
