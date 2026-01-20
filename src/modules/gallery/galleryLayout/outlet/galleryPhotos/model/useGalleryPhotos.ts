import { useState } from "react";
import { getGalleryPhotos } from "../api";
import { useSuspenseQuery } from "@tanstack/react-query";
import { breakpoints, useMediaQuery } from "@/shared/lib";

export const useGalleryPhotos = () => {
    const { data } = useSuspenseQuery({
        queryKey: ['galleryPhotos'],
        queryFn: getGalleryPhotos
    });
    const isTablet = useMediaQuery(breakpoints.tablet);
    const initialVisibleCount = isTablet ? 6 : 9;
    const [visibleCount, setVisibleCount] = useState(initialVisibleCount);

    const showAll = () => {
        setVisibleCount(data.length)
    }

    return { galleryPhotos: data, visibleCount, showAll };
};
