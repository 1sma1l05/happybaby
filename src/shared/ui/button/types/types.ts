type ButtonVariant = 'primary' | 'secondary' | 'outline';

export interface ButtonProps {
  variant?: ButtonVariant;
  fullWidth?: boolean;
  children: React.ReactNode;
  className?: string;
}
