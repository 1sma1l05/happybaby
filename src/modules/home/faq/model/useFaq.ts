import { getFaq } from '../api';
import { useLocalized } from '@/shared/lib/i18n/useLocalized';
import { useTranslation } from 'react-i18next';
import { useSuspenseQuery } from '@tanstack/react-query';
import { breakpoints, useMediaQuery } from '@/shared/lib';

export const useFaq = () => {
  const { data } = useSuspenseQuery({
    queryKey: ['faq'],
    queryFn: getFaq,
  });
  const { t } = useTranslation();
  const { tField } = useLocalized();
  const isDesktop = useMediaQuery(breakpoints.desktop);

  return { faqList: data, t, tField, isDesktop };
};
