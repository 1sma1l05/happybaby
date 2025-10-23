import React from 'react';
import { ContainerProps } from "shared/ui/container/types/types";
import "./Container.scss"

export const Container:React.FC<ContainerProps> = ({children, className, size}) => {
    return (
        <div className={`"container" ${className} ${size}`}>
            {children}
        </div>
    )
}