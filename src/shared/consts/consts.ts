import { IconFacebook, IconInstagram, IconTelegram, IconTikTok, IconWhatsapp } from '../assets';

export const paths = {
  home: '/',
  about: '/about',
  reports: '/reports',
  notFound: '*',
  gallery: '/gallery',
  galleryDetails: '/gallery/:id',
  news: '/news',
  newsFamilyHistory: 'family-history',
  newsEvents: 'events',
  newsDetails: '/news/:id',
  projects: '/projects',
  projectsDetails: '/projects/:id',
};

export const headerNav = [
  {
    id: 0,
    title: 'О фонде',
    to: paths.about,
  },
  {
    id: 1,
    title: 'Проекты',
    to: paths.projects,
  },
  {
    id: 2,
    title: 'Новости',
    to: paths.news,
  },
  {
    id: 3,
    title: 'Отчёты',
    to: paths.reports,
  },
  {
    id: 4,
    title: 'Галерея',
    to: paths.gallery,
  },
];

export const socials = [
  {
    id: 0,
    Icon: IconInstagram,
  },
  {
    id: 1,
    Icon: IconTikTok,
  },
  {
    id: 2,
    Icon: IconWhatsapp,
  },
  {
    id: 3,
    Icon: IconFacebook,
  },
  {
    id: 4,
    Icon: IconTelegram,
  },
];
