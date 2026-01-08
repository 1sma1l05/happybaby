import { breakpoints, useMediaQuery } from '@/shared/lib';
import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { useProjects } from '@/modules/projects/projectsMain/model';

export const useKeyPrograms = () => {
  const [isShowAll, setIsShowAll] = useState(false);
  const isMobile = useMediaQuery(breakpoints.mobile);
  const { projects } = useProjects();
  const { t } = useTranslation();

  const showMore = () => {
    setIsShowAll(!isShowAll);
  };

  return {
    keyPrograms: projects,
    isShowAll,
    isMobile,
    showMore,
    t,
  };
};
