import { useSuspenseQuery } from '@tanstack/react-query';
import { getProjectDetails } from '../api';

export const useProjectDetails = (slug: string) => {
    const { data } = useSuspenseQuery({
        queryKey: ['projectDetails', slug],
        queryFn: () => getProjectDetails(slug)
    });
    return { projectDetails: data };
};
