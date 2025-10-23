import React from 'react';
import "./Loading.scss"
import { LoadingProps } from "shared/ui/loading/types/types";

export const Loading: React.FC<LoadingProps> = ({ size = "medium" }) => {
    return (
        <div className={`dots-loading ${size}`}>
            <span></span>
            <span></span>
            <span></span>
        </div>
    )
}
