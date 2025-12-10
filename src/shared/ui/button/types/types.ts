import { ReactNode } from 'react';

type ButtonVariant = 'primary' | 'secondary' | 'outline' | 'icon' | 'nav';

export interface ButtonProps {
  variant?: ButtonVariant;
  onClick?: () => void;
  to?: string;
  fullWidth?: boolean;
  children: ReactNode;
  disabled?: boolean;
  className?: string;
  icon?: ReactNode;
}
