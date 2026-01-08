import { useMediaQuery, breakpoints } from '@/shared/lib';
import { useSuspenseQuery } from '@tanstack/react-query';
import { useTranslation } from 'react-i18next';
import { getPartners } from '../api';
import { useLocalized } from '@/shared/lib/i18n/useLocalized';

export const usePartners = () => {
  const { data } = useSuspenseQuery({
    queryKey: ['partners'],
    queryFn: getPartners,
  });
  const isMobile = useMediaQuery(breakpoints.mobile);
  const isTablet = useMediaQuery(breakpoints.tablet);
  const { tField } = useLocalized();
  const { t } = useTranslation();

  return { partners: data, isMobile, isTablet, tField, t };
};
