import { useTranslation } from 'react-i18next';
import { useSuspenseQuery } from '@tanstack/react-query';
import { getFaq } from '../api';
import { useLocalized } from '@/shared/lib/i18n/useLocalized';
import { breakpoints, useMediaQuery } from '@/shared/lib';

export const useFaq = () => {
  const { t } = useTranslation();
  const { tField } = useLocalized();
  const isDesktop = useMediaQuery(breakpoints.desktop);
  const { data } = useSuspenseQuery({
    queryKey: ['faq'],
    queryFn: getFaq,
  });

  return { faqItems: data, t, tField, isDesktop };
};
