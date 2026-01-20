import { useTranslation } from 'react-i18next';
import { getLocalizedField } from './getLocalizedField';
import { Language } from '@/shared/config/languages';

export const useLocalized = () => {
  const { i18n } = useTranslation();
  const lang = i18n.language as Language;

  const tField = <T extends Record<string, unknown>>(
    item: T | undefined,
    field: string,
  ): string | null => {
    const value = getLocalizedField(item as T, field, lang);
    return value.trim() === '' ? null : value;
  };

  return { tField, lang };
};
