import { ReactNode } from 'react';

export type ButtonType = 'details' | 'showMore' | 'readMore' | 'goHome' | 'nav' | 'navItem' | 'status';

export interface ButtonProps {
  type: ButtonType;
  onClick?: () => void;
  to?: string;
  disabled?: boolean;
  fullWidth?: boolean;
  isShowMore?: boolean;
  children?: ReactNode;
  className?: string;
}
