import { useState } from 'react';
import { useLocalized } from '@/shared/lib/i18n/useLocalized';
import { getGalleryAlbums } from '../api';
import { useSuspenseQuery } from '@tanstack/react-query';
import { breakpoints, useMediaQuery } from '@/shared/lib';

export const useGalleryAlbums = () => {
    const { data } = useSuspenseQuery({
        queryKey: ['galleryAlbums'],
        queryFn: getGalleryAlbums
    });
    const { tField } = useLocalized();
    const isTablet = useMediaQuery(breakpoints.tablet);
    const initialVisibleCount = isTablet ? 6 : 9;
    const [visibleCount, setVisibleCount] = useState(initialVisibleCount);

    const showAll = () => {
        setVisibleCount(data.length)
    }

    return { galleryAlbums: data, visibleCount, showAll, tField }
};

