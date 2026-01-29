import styles from './MainLayout.module.scss';
import classNames from 'classnames';
import { Suspense, useEffect, useState } from 'react';
import { Outlet, useLocation, matchRoutes } from 'react-router-dom';
import { paths, routes } from '@/shared/consts';
import { DonateDetailsModal, DonateWidget, Footer, Header, Loader } from '@/components';

export const MainLayout = () => {
  const { pathname } = useLocation();
  const isNotFoundPage = !matchRoutes(routes, pathname);
  const [isMenuOpen, setIsMenuOpen] = useState<boolean>(false);
  const [isModalOpen, setIsModalOpen] = useState<boolean>(false);
  const [isOpenDonateWidget, setIsOpenDonateWidget] = useState(false);

  const toggleMenu = () => {
    setIsMenuOpen((prev) => !prev);
  };

  const toggleModal = () => {
    setIsModalOpen((prev) => !prev);
  };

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

  useEffect(() => {
    const pathnames = isGalleryPage || isNewsPage;
    if (pathnames) return;
    window.scrollTo({
      top: 0,
      left: 0,
      behavior: 'instant',
    });
  }, [pathname]);

  useEffect(() => {
    document.body.style.overflow = isModalOpen ? 'hidden' : 'auto';
  }, [isModalOpen]);

  useEffect(() => {
    const handleScroll = () => {
      setIsOpenDonateWidget(window.scrollY >= 80);
    };

    window.addEventListener('scroll', handleScroll);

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
        <Footer />
      </Suspense>
    </div>
  );
};
