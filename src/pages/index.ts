import { lazy } from 'react';

export const AboutPage = lazy(() =>
  import('./aboutPage/AboutPage').then((module) => ({
    default: module.AboutPage,
  })),
);

export const GalleryDetailsPage = lazy(() =>
  import('./galleryDetailsPage/GalleryDetailsPage').then((module) => ({
    default: module.GalleryDetailsPage,
  })),
);

export const GalleryPage = lazy(() =>
  import('./galleryPage/GalleryPage').then((module) => ({
    default: module.GalleryPage,
  })),
);

export const HomePage = lazy(() =>
  import('./homePage/HomePage').then((module) => ({
    default: module.HomePage,
  })),
);

export const NewsDetailsPage = lazy(() =>
  import('./newsDetailsPage/NewsDetailsPage').then((module) => ({
    default: module.NewsDetailsPage,
  })),
);

export const NewsPage = lazy(() =>
  import('./newsPage/NewsPage').then((module) => ({
    default: module.NewsPage,
  })),
);

export const NotFoundPage = lazy(() =>
  import('./notFoundPage/NotFoundPage').then((module) => ({
    default: module.NotFoundPage,
  })),
);

export const ProjectDetailsPage = lazy(() =>
  import('./projectDetailsPage/ProjectDetailsPage').then((module) => ({
    default: module.ProjectDetailsPage,
  })),
);

export const ProjectsPage = lazy(() =>
  import('./projectsPage/ProjectsPage').then((module) => ({
    default: module.ProjectsPage,
  })),
);

export const ReportsPage = lazy(() =>
  import('./reportsPage/ReportsPage').then((module) => ({
    default: module.ReportsPage,
  })),
);
