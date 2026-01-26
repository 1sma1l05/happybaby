import { MainLayout } from '../layouts/MainLayout/MainLayout';
import { createBrowserRouter, Navigate } from 'react-router-dom';
import {
  AboutPage,
  GalleryPage,
  GalleryDetailsPage,
  NewsPage,
  NewsDetailsPage,
  NotFoundPage,
  ProjectsPage,
  ProjectDetailsPage,
  ReportsPage,
  HomePage,
} from '@/pages';
import { paths } from '@/shared/consts/consts';
import {
  GalleryAlbums,
  GalleryPhotos,
  GalleryVideos,
} from '@/modules/gallery/galleryLayout/outlet';
import {
  PublicationsEvents,
  PublicationsNews,
  PublicationsStories,
} from '@/modules/news/newsLayout/outlet/components';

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
      { path: paths.projectsDetails, element: <ProjectDetailsPage /> },
      // NewsPage
      {
        path: paths.news.newsMain,
        element: <NewsPage />,
        children: [
          {
            index: true,
            element: <Navigate to={paths.news.publications.publicationsNews} replace />,
          },
          { path: paths.news.publications.publicationsNews, element: <PublicationsNews /> },
          { path: paths.news.publications.publicationsStory, element: <PublicationsStories /> },
          { path: paths.news.publications.publicationsEvent, element: <PublicationsEvents /> },
        ],
      },
      { path: paths.news.publications.publicationDetails, element: <NewsDetailsPage /> },
      // GalleryPage
      {
        path: paths.gallery.galleryMain,
        element: <GalleryPage />,
        children: [
          {
            index: true,
            element: <Navigate to={paths.gallery.albums.albumsMain} replace />,
          },
          { path: paths.gallery.albums.albumsMain, element: <GalleryAlbums /> },
          { path: paths.gallery.photos.photosMain, element: <GalleryPhotos /> },
          { path: paths.gallery.videos.videosMain, element: <GalleryVideos /> },
        ],
      },
      { path: paths.gallery.albums.albumsDetails, element: <GalleryDetailsPage /> },
      { path: paths.notFound, element: <NotFoundPage /> },
    ],
  },
]);
