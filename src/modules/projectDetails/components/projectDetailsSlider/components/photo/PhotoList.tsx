import { Carusel } from "@/shared/ui";
import { PhotoItem } from "./PhotoItem";
import { ProjectDetailsMediaType } from "../../model";
import { breakpoints, useMediaQuery } from "@/shared/lib";

interface PhotoListProps {
    projectDetailsMedia: ProjectDetailsMediaType[]
}

export const PhotoList = ({ projectDetailsMedia }: PhotoListProps) => {
    const isMobile = useMediaQuery(breakpoints.mobile);
    const isTablet = useMediaQuery(breakpoints.tablet);
    return (
        <Carusel slidesToShow={isMobile ? 1 : isTablet ? 2 : 3} centerPadding='35px'>
            {
                projectDetailsMedia.map(item => <PhotoItem {...item} />)
            }
        </Carusel>
    );
};

