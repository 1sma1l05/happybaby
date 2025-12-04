import { TypographyWeight } from "@/shared/ui/typography/types/types";
import { useMediaQuery } from "./useMediaQuery";
import { breakpoints } from "./breakpoints";

export const useResponsiveWeight = (
    desktop: TypographyWeight,
    tablet: TypographyWeight,
    mobile: TypographyWeight
) => {
    const isMobile = useMediaQuery(breakpoints.mobile);
    const isTablet = useMediaQuery(breakpoints.tablet);

    if (isMobile) return mobile;
    if (isTablet) return tablet;
    return desktop;
};