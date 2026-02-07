import styles from './MainLayout.module.scss';
import classNames from 'classnames';
import { Suspense, useEffect, useRef, useState } from 'react';
import { Outlet, useLocation, matchRoutes } from 'react-router-dom';
import { paths, routes } from '@/shared/consts';
import { DonateDetailsModal, DonateWidget, Footer, Header, Loader } from '@/components';

export const MainLayout = () => {
  const location = useLocation();
  const { pathname, key } = location;

  const isNotFoundPage = !matchRoutes(routes, pathname);

  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isOpenDonateWidget, setIsOpenDonateWidget] = useState(false);

  const footerRef = useRef<HTMLDivElement | null>(null);

  const toggleMenu = () => setIsMenuOpen((p) => !p);
  const toggleModal = () => setIsModalOpen((p) => !p);

  const isNewsPage = [
    paths.news.publications.publicationsNews,
    paths.news.publications.publicationsStory,
    paths.news.publications.publicationsEvent,
  ].includes(pathname);

  const isGalleryPage = [
    paths.gallery.albums.albumsMain,
    paths.gallery.videos.videosMain,
    paths.gallery.photos.photosMain,
  ].includes(pathname);

  /* ---------- Scroll to top (even on same route) ---------- */
  useEffect(() => {
    if (isGalleryPage || isNewsPage) return;

    window.scrollTo({
      top: 0,
      left: 0,
      behavior: 'instant',
    });
  }, [key]); // 🔥 ключ всегда новый при навигации

  /* ---------- Body scroll lock ---------- */
  useEffect(() => {
    document.body.style.overflow = isModalOpen ? 'hidden' : 'auto';
  }, [isModalOpen]);

  /* ---------- DonateWidget logic ---------- */
  useEffect(() => {
    const handleScroll = () => {
      const footerEl = footerRef.current;

      if (!footerEl) {
        setIsOpenDonateWidget(window.scrollY >= 80);
        return;
      }

      const footerRect = footerEl.getBoundingClientRect();
      const windowHeight = window.innerHeight;

      const isFooterVisible = footerRect.top < windowHeight && footerRect.bottom > 0;

      if (isFooterVisible) {
        setIsOpenDonateWidget(false);
      } else {
        setIsOpenDonateWidget(window.scrollY >= 80);
      }
    };

    window.addEventListener('scroll', handleScroll);
    handleScroll(); // initial

    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  return (
    <div className={styles.layout}>
      <Header
        isMenuOpen={isMenuOpen}
        isModalOpen={isModalOpen}
        toggleMenu={toggleMenu}
        toggleModal={toggleModal}
      />

      <Suspense fallback={<Loader />}>
        <div
          className={classNames(
            styles['layout__content'],
            isNotFoundPage && styles['layout__content--not-found'],
          )}>
          <Outlet />

          {isModalOpen && <DonateDetailsModal toggleModal={toggleModal} />}

          <DonateWidget isOpenDonateWidget={isOpenDonateWidget} toggleModal={toggleModal} />
        </div>

        {/* Footer */}
        <div ref={footerRef}>
          <Footer />
        </div>
      </Suspense>
    </div>
  );
};
