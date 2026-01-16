import { MainLayout } from '../layouts/MainLayout/MainLayout';
import { createBrowserRouter, Navigate } from 'react-router-dom';
import { HomePage, AboutPage, GalleryPage, GalleryDetailsPage, NewsPage, NewsDetailsPage, NotFoundPage, ProjectsPage, ProjectDetailsPage, ReportsPage } from '@/pages';
import { paths } from '@/shared/consts/consts';
import { NewsEvents, NewsFamilyHistory, NewsMain } from '@/modules/news/newsLayout/outlets';
import { GalleryAlbums, GalleryPhotos, GalleryVideos } from '@/modules/gallery/galleryMain/outlet';

export const router = createBrowserRouter([
  {
    element: <MainLayout />,
    children: [
      // HomePage
      { path: paths.home, element: <HomePage /> },
      // AboutPage
      { path: paths.about, element: <AboutPage /> },
      // ReportsPage
      { path: paths.reports, element: <ReportsPage /> },
      // ProjectsPage
      { path: paths.projects, element: <ProjectsPage /> },
      // ProjectDetailsPage
      { path: paths.projectsDetails, element: <ProjectDetailsPage />, },
      // NewsPage
      {
        path: paths.news,
        element: <NewsPage />,
        children: [
          { path: paths.news, element: <NewsMain /> },
          { path: paths.newsFamilyHistory, element: <NewsFamilyHistory /> },
          { path: paths.newsEvents, element: <NewsEvents /> },
        ],
      },
      // NewsDetailsPage
      { path: paths.newsDetails, element: <NewsDetailsPage /> },
      // GalleryPage
      {
        path: paths.gallery.main,
        element: <GalleryPage />,
        children: [
          {
            index: true,
            element: <Navigate to={paths.gallery.albums.albumsMain} replace />
          },
          { path: paths.gallery.albums.albumsMain, element: <GalleryAlbums /> },
          { path: paths.gallery.photos.photosMain, element: <GalleryPhotos /> },
          { path: paths.gallery.videos.videosMain, element: <GalleryVideos /> }
        ]
      },
      { path: paths.gallery.albums.albumsDetails, element: <GalleryDetailsPage /> },
      { path: paths.notFound, element: <NotFoundPage /> },
    ],
  },
]);
