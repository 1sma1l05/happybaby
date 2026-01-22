import { ReactNode } from 'react';

export type ButtonType = 'donate' | 'details' | 'showMore' | 'readMore' | 'goHome' | 'nav' | 'navItem' | 'status';

export interface ButtonProps {
  type: ButtonType;
  onClick?: () => void;
  to?: string;
  isLoading?: boolean;
  disabled?: boolean;
  fullWidth?: boolean;
  children?: ReactNode;
  className?: string;
}
