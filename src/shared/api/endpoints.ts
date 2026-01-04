export const endpoints = {
    main: {
        mainBlock: "/main/main-block/",
        partners: {
            list: "/main/partners/"
        },
        faqs: {
            list: "/main/faqs/",
            detail: (id: number) => `/main/faqs/${id}`
        }
    },
    about_fund: {
        items: "/about_us/items/"
    },
    footer: {
        contacts: '/contacts/address/',
    }
};
