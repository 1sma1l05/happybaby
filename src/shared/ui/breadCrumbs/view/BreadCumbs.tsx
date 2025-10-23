import React from 'react';
import "./BreadCrumbs.scss";
import { BreadCrumbProps } from "shared/ui/breadCrumbs/types/types";

export const BreadCrumbs: React.FC<BreadCrumbProps> = ({ items }) => {
    return (
        <nav className="breadCrumbs">
            {items.map((item, index) => (
                <span key={index} className="item">
                    {item.href ? (
                        <a href={item.href} className="link">
                            {item.label}
                        </a>
                    ) : (
                        <span className="current">
                            {item.label}
                        </span>
                    )}
                    {index < items.length - 1 && (
                        <span className="separator">/</span>
                    )}
                </span>
            ))}
        </nav>
    );
};
