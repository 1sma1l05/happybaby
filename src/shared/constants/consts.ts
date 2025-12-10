export const paths = {
  home: '/',
  about: '/about',
  reports: '/reports',
  notFound: '*',
  gallery: '/gallery',
  galleryDetails: '/gallery/:id',
  news: '/news',
  newsDetails: '/news/:id',
  projects: '/projects',
  projectsDetails: '/projects/:id',
};

export const headerNav = [
  {
    title: 'О фонде',
    to: paths.about,
  },
  {
    title: 'Проекты',
    to: paths.projects,
  },
  {
    title: 'Новости',
    to: paths.news,
  },
  {
    title: 'Отчёты',
    to: paths.reports,
  },
  {
    title: 'Галерея',
    to: paths.gallery,
  },
];
