import { useSuspenseQuery } from "@tanstack/react-query";
import { getPublicationsNewsType } from "../api/api";


export const usePublicationsNewsType = (news_type: string, page: number, limit: number) => {
    const { data } = useSuspenseQuery({
        queryKey: ['publicationsNewsType', news_type],
        queryFn: () => getPublicationsNewsType(news_type, page, limit)
    });
    return { publicationsNewsType: data };
};

