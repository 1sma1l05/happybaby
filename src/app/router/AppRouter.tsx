import { MainLayout } from '../layouts/MainLayout/MainLayout';
import { createBrowserRouter } from 'react-router-dom';
import {
  HomePage,
  AboutPage,
  GalleryPage,
  GalleryDetailsPage,
  NewsPage,
  NewsDetailsPage,
  NotFoundPage,
  ProjectsPage,
  ProjectDetailsPage,
  ReportsPage,
} from '@/pages';
import { WithSuspense } from '@/shared/lib';
import { paths } from '@/shared/constants/consts';

export const router = createBrowserRouter([
  {
    element: <MainLayout />,
    children: [
      { path: paths.home, element: WithSuspense(<HomePage />) },
      { path: paths.about, element: WithSuspense(<AboutPage />) },
      { path: paths.reports, element: WithSuspense(<ReportsPage />) },
      { path: paths.notFound, element: WithSuspense(<NotFoundPage />) },
      { path: paths.gallery, element: WithSuspense(<GalleryPage />) },
      {
        path: paths.galleryDetails,
        element: WithSuspense(<GalleryDetailsPage />),
      },
      { path: paths.news, element: WithSuspense(<NewsPage />) },
      { path: paths.newsDetails, element: WithSuspense(<NewsDetailsPage />) },
      { path: paths.projects, element: WithSuspense(<ProjectsPage />) },
      {
        path: paths.projectsDetails,
        element: WithSuspense(<ProjectDetailsPage />),
      },
    ],
  },
]);
