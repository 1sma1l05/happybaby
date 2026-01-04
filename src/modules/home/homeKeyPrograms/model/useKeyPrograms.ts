import { breakpoints, useMediaQuery } from '@/shared/lib';
import { fakeDataKeyPrograms } from './fakeData';
import { useState } from 'react';
import { useTranslation } from 'react-i18next';

export const useKeyPrograms = () => {
  const [isShowAll, setIsShowAll] = useState(false);
  const isMobile = useMediaQuery(breakpoints.mobile);
  const data = fakeDataKeyPrograms;
  const { t } = useTranslation();

  const showMore = () => {
    setIsShowAll(!isShowAll);
  };

  return {
    keyProgramsItems: data,
    isShowAll,
    isMobile,
    showMore,
    t
  };
};
