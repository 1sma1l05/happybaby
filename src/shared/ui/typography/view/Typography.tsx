import React from 'react';
import { TypographyProps} from "shared/ui/typography/types/types";
import "typography.scss"

export const Typography: React.FC<TypographyProps> = ({variant, children}) => {
    return <span className={`${variant}`}>{children}</span>;
}