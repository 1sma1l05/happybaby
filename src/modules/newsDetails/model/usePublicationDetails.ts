import { useSuspenseQuery } from "@tanstack/react-query";
import { getPublicationDetails } from "../api";


export const usePublicationDetails = (slug: string) => {
    const { data } = useSuspenseQuery({
        queryKey: ['publicationDetails', slug],
        queryFn: () => getPublicationDetails(slug)
    });
    return { publicationDetails: data };
};

