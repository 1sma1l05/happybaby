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

export const router = createBrowserRouter([
  {
    element: <MainLayout />,
    children: [
      { path: '/', element: <HomePage /> },
      { path: '/about', element: <AboutPage /> },
      { path: '/reports', element: <ReportsPage /> },
      { path: '/not-found', element: <NotFoundPage /> },
      { path: '/gallery', element: <GalleryPage /> },
      { path: '/gallery/:id', element: <GalleryDetailsPage /> },
      { path: '/news', element: <NewsPage /> },
      { path: '/news/:id', element: <NewsDetailsPage /> },
      { path: '/projects', element: <ProjectsPage /> },
      { path: '/project/:id', element: <ProjectDetailsPage /> },
    ],
  },
]);
