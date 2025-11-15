import { ImageProps } from '../types/types';
import { FC } from 'react';

export const Image: FC<ImageProps> = ({ src, alt, className }) => {
  return <img src={src} alt={alt} className={className} />;
};
