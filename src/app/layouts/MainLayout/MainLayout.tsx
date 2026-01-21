import styles from './MainLayout.module.scss';
import { Outlet, useLocation, matchRoutes } from 'react-router-dom';
import { Suspense, useEffect, useState } from 'react';
import classNames from 'classnames';
import { DonateDetailsModal, DonateWidget, Footer, Header, Loader } from '@/components';
import { paths, routes } from '@/shared/consts';

export const MainLayout = () => {
  const [isOpenMenu, setIsOpenMenu] = useState(false);
  const [isOpenModal, setIsOpenModal] = useState(false);
  const [showDonateWidget, setShowDonateWidget] = useState(true);
  const { pathname } = useLocation();

  const toggleMenu = () => {
    setIsOpenMenu((prev) => !prev);
  };

  const toggleModal = () => {
    setIsOpenModal((prev) => !prev);
  };

  const isHomePage = pathname === paths.home;
  const isNotFoundPage = !matchRoutes(routes, pathname);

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
    if (isOpenMenu || isOpenModal) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
  }, [isOpenMenu, isOpenModal]);

  useEffect(() => {
    if (!isHomePage) return;

    const handleScroll = () => {
      setShowDonateWidget(window.scrollY >= 80);
    };

    // первичная проверка
    handleScroll();

    window.addEventListener('scroll', handleScroll);

    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, [isHomePage]);

  return (
    <div className={styles.layout}>
      <Header toggleMenu={toggleMenu} toggleModal={toggleModal} isOpenMenu={isOpenMenu} />
      <Suspense fallback={<Loader />}>
        <div
          className={classNames(
            styles['layout__content'],
            isNotFoundPage && styles['layout__content--not-found'],
          )}>
          {isHomePage && (
            <DonateWidget
              className={classNames(styles.donateWidget, {
                [styles.visible]: showDonateWidget,
              })}
              toggleModal={toggleModal}
            />
          )}
          <Outlet />
          {isOpenModal && <DonateDetailsModal toggleModal={toggleModal} />}
        </div>
        <Footer />
      </Suspense>
    </div>
  );
};
