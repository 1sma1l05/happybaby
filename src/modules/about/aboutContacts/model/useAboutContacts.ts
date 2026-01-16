import { useTranslation } from 'react-i18next';
import { useSuspenseQuery } from '@tanstack/react-query';
import { getAboutContacts } from '../api';
import { useLocalized } from '@/shared/lib/i18n/useLocalized';

export const useAboutContacts = () => {
  const { data } = useSuspenseQuery({
    queryKey: ['contacts'],
    queryFn: getAboutContacts
  });
  console.log(data)
  const { t } = useTranslation();
  const { tField } = useLocalized();
  const note = tField(data, 'note');
  return { contacts: data, note, t };
};
