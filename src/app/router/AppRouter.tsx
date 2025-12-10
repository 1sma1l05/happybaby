import { MainLayout } from '../layouts/MainLayout/MainLayout';
import { createBrowserRouter } from 'react-router-dom';
import { HomePage, AboutPage, GalleryPage, GalleryDetailsPage, NewsPage, NewsDetailsPage, NotFoundPage, ProjectsPage, ProjectDetailsPage, ReportsPage } from '@/pages';
import {} from '@/shared/lib';
import { paths } from '@/shared/constants/consts';

export const router = createBrowserRouter([
  {
    element: <MainLayout />,
    children: [
      { path: paths.home, element: <HomePage /> },
      { path: paths.about, element: <AboutPage /> },
      { path: paths.reports, element: <ReportsPage /> },
      { path: paths.notFound, element: <NotFoundPage /> },
      { path: paths.gallery, element: <GalleryPage /> },
      {
        path: paths.galleryDetails,
        element: <GalleryDetailsPage />,
      },
      { path: paths.news, element: <NewsPage /> },
      { path: paths.newsDetails, element: <NewsDetailsPage /> },
      { path: paths.projects, element: <ProjectsPage /> },
      {
        path: paths.projectsDetails,
        element: <ProjectDetailsPage />,
      },
    ],
  },
]);
