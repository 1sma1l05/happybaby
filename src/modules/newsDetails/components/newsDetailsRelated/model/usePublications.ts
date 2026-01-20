import { useSuspenseQuery } from '@tanstack/react-query';
import { getPublications } from '../api';

export const usePublications = () => {
    const { data } = useSuspenseQuery({
        queryKey: ['publications'],
        queryFn: getPublications
    });
    return { publications: data };
};
