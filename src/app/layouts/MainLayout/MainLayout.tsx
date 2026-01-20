import styles from './MainLayout.module.scss';
import { Outlet, useLocation } from 'react-router-dom';
import { Suspense, useEffect, useState } from 'react';
import { DonateDetailsModal, DonateWidget, Footer, Header, Loader } from '@/components';
import { paths } from '@/shared/consts';
import { matchRoutes } from 'react-router-dom';
import classNames from 'classnames';

export const MainLayout = () => {
  const [modal, setModal] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const { pathname } = useLocation();

  const isNewsPage = [
    paths.news.publications.publicationsNews,
    paths.news.publications.publicationsStory,
    paths.news.publications.publicationsEvent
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

  const isHomePage = pathname === paths.home;

  const routes = [
    { path: paths.home },
    { path: paths.about },
    { path: paths.reports },
    { path: paths.projects },
    { path: paths.projectsDetails },

    { path: paths.news.newsMain },
    { path: paths.news.publications.publicationsNews },
    { path: paths.news.publications.publicationsStory },
    { path: paths.news.publications.publicationsEvent },
    { path: paths.news.publications.publicationDetails },

    { path: paths.gallery.galleryMain },
    { path: paths.gallery.albums.albumsMain },
    { path: paths.gallery.albums.albumsDetails },
    { path: paths.gallery.photos.photosMain },
    { path: paths.gallery.videos.videosMain },
  ];

  const isNotFoundPage = !matchRoutes(routes, pathname);

  return (
    <div className={styles.layout}>
      <Header isMenuOpen={isMenuOpen} handleToggle={handleToggle} toggleModal={toggleModal} />
      <Suspense fallback={<Loader />}>
        <div className={classNames(styles['layout__content'], isNotFoundPage && styles['layout__content--not-found'])}>
          {isHomePage && <DonateWidget isMenuOpen={isMenuOpen} toggleModal={toggleModal} />}
          <Outlet />
          {modal && <DonateDetailsModal toggleModal={toggleModal} />}
        </div>
        <Footer />
      </Suspense>
    </div>
  );
};
