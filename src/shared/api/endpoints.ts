export const endpoints = {
  main: {
    mainBlock: '/main/main-block/',
    partners: {
      list: '/main/partners/',
    },
    faqs: {
      list: '/main/faqs/',
      detail: (id: number) => `/main/faqs/${id}`,
    },
  },
  about: {
    hero: '/pages/about-us/',
    missionAndGoals: '/about_us/items/',
    team: '/about_us/team/',
    docs: '/about_us/docs/',
    contacts: '/about_us/contacts/'
  },
  projects: {
    projectsList: '/projects/',
    projectsDetails: (slug: string) => `/projects/${slug}/`,
    projectsDetailsMedia: (slug: string) => `/projects/${slug}/media/`,
    projectsDetailsReports: (slug: string) => `/projects/${slug}/reports/`
  },
  footer: {
    contacts: '/contacts/address/',
    donationInfo: '/contacts/donation-info/',
    socialsMediaLinks: '/contacts/social-media-links/',
  },
  contacts: {
    address: '/contacts/address/',
    donationInfo: '/contacts/donation-info/',
    socialMediaLinks: '/contacts/social-media-links/',
  },
  pages: {
    aboutUs: '/pages/about-us/',
    projects: '/pages/projects/',
    news: '/pages/news/',
    docs: '/pages/docs',
    gallery: '/pages/gallery/'
  },
  gallery: {
    albums: '/gallery/albums/',
    albumDetails: (slug: string) => `/gallery/albums/${slug}/`,
    photos: '/gallery/photos/',
    photoDetails: (id: string) => `/gallery/photos/${id}/`,
    videos: '/gallery/videos/',
    videoDetails: (id: string) => `/gallery/videos/${id}/`,
  }
};
