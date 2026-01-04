import { Hero } from "@/components";
import { useGalleryHero } from "../model";


export const GalleryHero = () => {
    const { galleryHeroData } = useGalleryHero();
    return <Hero type="primary" heroData={galleryHeroData} />
};

