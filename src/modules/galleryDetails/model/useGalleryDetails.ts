import { useSuspenseQuery } from '@tanstack/react-query';
import { getGalleryDetails } from '../api';

export const useGalleryDetails = (slug: string) => {
    const { data } = useSuspenseQuery({
        queryKey: ['galleryDetails', slug],
        queryFn: () => getGalleryDetails(slug)
    });
    return { galleryDetails: data };
};

