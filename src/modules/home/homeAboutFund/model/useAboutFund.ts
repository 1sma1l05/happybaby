import { fakeDataAboutFund } from './fakeData';

export const useAboutFund = () => {
  const data = fakeDataAboutFund;
  return {
    aboutFundItems: data,
  };
};
