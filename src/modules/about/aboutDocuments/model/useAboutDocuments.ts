import { useTranslation } from 'react-i18next';
import { getDocumentsList } from '../api';
import { useSuspenseQuery } from '@tanstack/react-query';
import { useLocalized } from '@/shared/lib/i18n/useLocalized';

export const useAboutDocuments = () => {
  const { data } = useSuspenseQuery({
    queryKey: ['aboutDocuments'],
    queryFn: getDocumentsList
  });
  const { t } = useTranslation();
  const { tField } = useLocalized();
  return { documentsList: data, t, tField };
};
