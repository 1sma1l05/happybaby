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
  },
  projects: {
    hero: '/pages/projects/',
    projectsList: '/projects/',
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
};
