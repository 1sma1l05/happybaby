export type ButtonType = 'details' | 'showMore' | 'readMore' | 'goHome';

export interface ButtonProps {
  type?: ButtonType;
  onClick?: () => void;
  disabled?: boolean;
  fullWidth?: boolean;
  className?: string;
}
