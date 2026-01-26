import styles from './MainLayout.module.scss';
import classNames from 'classnames';
import { Suspense, useEffect } from 'react';
import { Outlet, useLocation, matchRoutes } from 'react-router-dom';
import { paths, routes } from '@/shared/consts';
import { Footer, Header, Loader } from '@/components';

export const MainLayout = () => {
  const { pathname } = useLocation();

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

  return (
    <div className={styles.layout}>
      <Header />
      <Suspense fallback={<Loader />}>
        <div
          className={classNames(
            styles['layout__content'],
            isNotFoundPage && styles['layout__content--not-found'],
          )}>
          <Outlet />
        </div>
        <Footer />
      </Suspense>
    </div>
  );
};
