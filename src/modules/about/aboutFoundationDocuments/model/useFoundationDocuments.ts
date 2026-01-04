import { useTranslation } from 'react-i18next';
import { fakeDataFoundationDocuments } from './fakeData';

export const useFoundationDocuments = () => {
  const data = fakeDataFoundationDocuments;
  const { t } = useTranslation();
  return {
    foundationDocumentsItems: data,
    t
  };
};
