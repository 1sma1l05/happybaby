import { MainLayout } from '../layouts/MainLayout/MainLayout';
import { createBrowserRouter } from 'react-router-dom';
import { HomePage, AboutPage, GalleryPage, GalleryDetailsPage, NewsPage, NewsDetailsPage, NotFoundPage, ProjectsPage, ProjectDetailsPage, ReportsPage } from '@/modules';
import { paths } from '@/shared/consts/consts';
import { NewsEvents, NewsFamilyHistory, NewsMain } from '@/modules/news/view/newsLayout/components';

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
      {
        path: paths.news,
        element: <NewsPage />,
        children: [
          { path: paths.news, element: <NewsMain /> },
          { path: paths.newsFamilyHistory, element: <NewsFamilyHistory /> },
          { path: paths.newsEvents, element: <NewsEvents /> },
        ],
      },
      { path: paths.newsDetails, element: <NewsDetailsPage /> },
      { path: paths.projects, element: <ProjectsPage /> },
      {
        path: paths.projectsDetails,
        element: <ProjectDetailsPage />,
      },
    ],
  },
]);
