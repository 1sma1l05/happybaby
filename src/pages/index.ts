import { lazy } from 'react';

export const AboutPage = lazy(() =>
  import('./AboutPage/AboutPage').then((module) => ({
    default: module.AboutPage,
  })),
);

export const GalleryDetailsPage = lazy(() =>
  import('./GalleryDetailsPage/GalleryDetailsPage').then((module) => ({
    default: module.GalleryDetailsPage,
  })),
);

export const GalleryPage = lazy(() =>
  import('./GalleryPage/GalleryPage').then((module) => ({
    default: module.GalleryPage,
  })),
);

export const HomePage = lazy(() =>
  import('./HomePage/HomePage').then((module) => ({
    default: module.HomePage,
  })),
);

export const NewsDetailsPage = lazy(() =>
  import('./NewsDetailsPage/NewsDetailsPage').then((module) => ({
    default: module.NewsDetailsPage,
  })),
);

export const NewsPage = lazy(() =>
  import('./NewsPage/NewsPage').then((module) => ({
    default: module.NewsPage,
  })),
);

export const NotFoundPage = lazy(() =>
  import('./NotFoundPage/NotFoundPage').then((module) => ({
    default: module.NotFoundPage,
  })),
);

export const ProjectDetailsPage = lazy(() =>
  import('./ProjectDetailsPage/ProjectDetailsPage').then((module) => ({
    default: module.ProjectDetailsPage,
  })),
);

export const ProjectsPage = lazy(() =>
  import('./ProjectsPage/ProjectsPage').then((module) => ({
    default: module.ProjectsPage,
  })),
);

export const ReportsPage = lazy(() =>
  import('./ReportsPage/ReportsPage').then((module) => ({
    default: module.ReportsPage,
  })),
);
