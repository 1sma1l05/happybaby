import { getTeam } from '../api';
import { useLocalized } from '@/shared/lib/i18n/useLocalized';
import { useTranslation } from 'react-i18next';
import { useSuspenseQuery } from '@tanstack/react-query';
import { useMediaQuery, breakpoints } from '@/shared/lib';

export const useTeam = () => {
  const { data } = useSuspenseQuery({
    queryKey: ['aboutTeam'],
    queryFn: getTeam
  });
  const { t } = useTranslation();
  const { tField } = useLocalized();
  const isMobile = useMediaQuery(breakpoints.mobile);
  const isTablet = useMediaQuery(breakpoints.tablet);
  const sortedTeam = data.sort((a, b) => a.order - b.order);
  return {
    teamList: sortedTeam,
    t,
    tField,
    isMobile,
    isTablet,
  };
};
