import { IconFacebook, IconInstagram, IconTelegram, IconTikTok, IconWhatsapp } from '../assets';
import { SocialItem } from '../types';

export const paths = {
  home: '/',
  about: '/about',
  reports: '/reports',
  notFound: '*',
  gallery: {
    main: '/gallery',
    albums: {
      albumsMain: '/gallery/albums',
      albumsDetails: '/gallery/albums/:slug'
    },
    photos: {
      photosMain: '/gallery/photos',
      photosDetails: '/gallery/photos/:id'
    },
    videos: {
      videosMain: '/gallery/videos',
      videosDetails: '/gallery/videos/:id'
    },
  },
  news: '/news',
  newsFamilyHistory: 'family-history',
  newsEvents: 'events',
  newsDetails: '/news/:slug',
  projects: '/projects',
  projectsDetails: '/projects/:slug',
};

export const headerNav = [
  {
    id: 0,
    title: 'navPages.aboutFund',
    to: paths.about,
  },
  {
    id: 1,
    title: 'navPages.projects',
    to: paths.projects,
  },
  {
    id: 2,
    title: 'navPages.news',
    to: paths.news,
  },
  {
    id: 3,
    title: 'navPages.reports',
    to: paths.reports,
  },
  {
    id: 4,
    title: 'navPages.gallery',
    to: paths.gallery.main,
  },
];

export const socials: SocialItem[] = [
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
