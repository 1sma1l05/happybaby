import { useSuspenseQuery } from "@tanstack/react-query";
import { getGallery } from "../api";
import galleryHeroBackground from '@/shared/assets/images/gallery-hero-background.jpg';
import { env } from "@/shared/config";
import { useLocalized } from "@/shared/lib/i18n/useLocalized";

export const useGalleryHero = () => {
    const { data } = useSuspenseQuery({
        queryKey: ['galleryHero'],
        queryFn: getGallery
    });
    const background = data.cover ? env.MEDIA_BASE_URL + data.cover : galleryHeroBackground;
    const { tField } = useLocalized();
    const name = tField(data, 'name');
    const description = tField(data, 'description');
    return { background, name, description };
};

