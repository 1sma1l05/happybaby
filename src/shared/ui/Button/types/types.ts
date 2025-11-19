export type ButtonType = 'details' | 'showMore' | 'readMore' | 'goHome';

export interface ButtonProps {
  type?: ButtonType;
  onClick: () => void;
  disabled?: boolean;
  className?: string;
}
