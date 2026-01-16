import { getPartners } from '../api';
import { useLocalized } from '@/shared/lib/i18n/useLocalized';
import { useTranslation } from 'react-i18next';
import { useSuspenseQuery } from '@tanstack/react-query';
import { useMediaQuery, breakpoints } from '@/shared/lib';

export const usePartners = () => {
  const { data } = useSuspenseQuery({
    queryKey: ['aboutPartners'],
    queryFn: getPartners,
  });
  const { t } = useTranslation();
  const { tField } = useLocalized();
  const isMobile = useMediaQuery(breakpoints.mobile);
  const isTablet = useMediaQuery(breakpoints.tablet);
  return { partners: data, t, tField, isMobile, isTablet };
};
