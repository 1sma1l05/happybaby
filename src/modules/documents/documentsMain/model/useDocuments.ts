import { getDocuments } from '../api';
import { useSuspenseQuery } from '@tanstack/react-query';

export const useDocuments = () => {
    const { data } = useSuspenseQuery({
        queryKey: ['documents-list'],
        queryFn: getDocuments
    });
    return { documentsList: data };
};

