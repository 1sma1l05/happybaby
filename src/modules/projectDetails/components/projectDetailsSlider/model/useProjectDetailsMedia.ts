import { useSuspenseQuery } from "@tanstack/react-query";
import { getProjectDetailsMedia } from "../api";

export const useProjectDetailsMedia = (slug: string) => {
    const { data } = useSuspenseQuery({
        queryKey: ['projectDetailsMedia', slug],
        queryFn: () => getProjectDetailsMedia(slug),
        select: (data) =>
            [...data].sort((a, b) => a.order - b.order),
    });
    return { projectDetailsMedia: data };
};

