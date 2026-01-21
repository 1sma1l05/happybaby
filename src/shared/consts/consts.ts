import { IconFacebook, IconInstagram, IconTelegram, IconTikTok, IconWhatsapp } from '../assets';
import { SocialItem } from '../types';

export const paths = {
  home: '/',
  about: '/about',
  reports: '/reports',
  notFound: '*',
  gallery: {
    galleryMain: '/gallery',
    albums: {
      albumsMain: '/gallery/albums',
      albumsDetails: '/gallery/albums/:slug',
    },
    photos: {
      photosMain: '/gallery/photos',
      photosDetails: '/gallery/photos/:id',
    },
    videos: {
      videosMain: '/gallery/videos',
      videosDetails: '/gallery/videos/:id',
    },
  },
  news: {
    newsMain: '/news',
    publications: {
      publicationsNews: '/news/publications/news/',
      publicationsEvent: '/news/publications/event/',
      publicationsStory: '/news/publications/story/',
      publicationDetails: '/news/publication/:slug/',
    },
  },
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
    to: paths.news.newsMain,
  },
  {
    id: 3,
    title: 'navPages.reports',
    to: paths.reports,
  },
  {
    id: 4,
    title: 'navPages.gallery',
    to: paths.gallery.galleryMain,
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

export const routes = [
  { path: paths.home },
  { path: paths.about },
  { path: paths.reports },
  { path: paths.projects },
  { path: paths.projectsDetails },

  { path: paths.news.newsMain },
  { path: paths.news.publications.publicationsNews },
  { path: paths.news.publications.publicationsStory },
  { path: paths.news.publications.publicationsEvent },
  { path: paths.news.publications.publicationDetails },

  { path: paths.gallery.galleryMain },
  { path: paths.gallery.albums.albumsMain },
  { path: paths.gallery.albums.albumsDetails },
  { path: paths.gallery.photos.photosMain },
  { path: paths.gallery.videos.videosMain },
];
