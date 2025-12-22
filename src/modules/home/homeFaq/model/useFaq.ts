import { fakeDataFaq } from './fakeData';

export const useFaq = () => {
  const data = fakeDataFaq;
  return {
    faqItems: data,
  };
};
