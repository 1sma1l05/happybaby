import { fakeDataFoundationDocuments } from './fakeData';

export const useFoundationDocuments = () => {
  const data = fakeDataFoundationDocuments;
  return {
    foundationDocumentsItems: data,
  };
};
