import { useState } from 'react';
import { getGalleryVideos } from '../api';
import { useSuspenseQuery } from '@tanstack/react-query';
import { breakpoints, useMediaQuery } from '@/shared/lib';

export const useGalleryVideos = () => {
    const { data } = useSuspenseQuery({
        queryKey: ['galleryVideos'],
        queryFn: getGalleryVideos
    });
    const isTablet = useMediaQuery(breakpoints.tablet);
    const initialVisibleCount = isTablet ? 6 : 9;
    const [visibleCount, setVisibleCount] = useState(initialVisibleCount);

    const showAll = () => {
        setVisibleCount(data.length)
    }

    return { galleryVideos: data, visibleCount, showAll };
};

