import { useState } from 'react';
import { useProjects } from '@/modules/projects/projectsMain/model';
import { useTranslation } from 'react-i18next';
import { breakpoints, useMediaQuery } from '@/shared/lib';

export const useKeyPrograms = () => {
  const { projects } = useProjects();
  const { t } = useTranslation();
  const isMobile = useMediaQuery(breakpoints.mobile);
  const isTablet = useMediaQuery(breakpoints.tablet);
  return {
    keyProgramsList: projects,
    t,
    isMobile,
    isTablet
  };
};
