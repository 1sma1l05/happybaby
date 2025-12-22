export type TypographyVariant = 'h1' | 'h2' | 'h3' | 'h4' | 'h5' | 'bodyText' | 'text1' | 'text2';
export type TypographyWeight = 'bold' | 'semibold' | 'medium' | 'regular';
export type TypographyColor = 'gray-300' | 'gray-950' | 'brown-45' | 'brown' | 'white-100' | 'inherit';
export type TypographyAlign = 'left' | 'center' | 'right';
export type TypographyTransform = 'uppercase' | 'lowercase' | 'capitalize' | 'none';
export type TypographyTruncate = number;
export type TypographyStatus = 'done' | 'planned' | 'in_progress';

export interface TypographyProps {
  variant: TypographyVariant;
  weight: TypographyWeight;
  color?: TypographyColor;
  align?: TypographyAlign;
  transform?: TypographyTransform;
  truncate?: TypographyTruncate;
  status?: TypographyStatus;
  style?: React.CSSProperties;
  onClick?: () => void;
  onNavigate?: string | null;
  children: React.ReactNode;
  className?: string;
}
