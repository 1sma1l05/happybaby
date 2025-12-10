export type TypographyVariant = 'h1' | 'h2' | 'h3' | 'h4' | 'h5' | 'bodyText1' | 'bodyText2';
export type TypographyWeight = 'bold' | 'semibold' | 'medium' | 'regular';
export type TypographyColor = 'primary' | 'secondary' | 'gray-300' | 'gray-950' | 'brown-45' | 'brown' | 'white-100' | `yellow-50` | 'inherit';
export type TypographyFont = null | 'Lato' | 'Frank';

export type TypographyAlign = 'left' | 'center' | 'right';
export type TypographyTransform = 'uppercase' | 'lowercase' | 'none' | 'capitalize';
export type TypographyTruncate = number;

export interface TypographyProps {
  variant: TypographyVariant;
  weight: TypographyWeight;
  color?: TypographyColor;
  align?: TypographyAlign;
  font?: TypographyFont;
  transform?: TypographyTransform;
  truncate?: TypographyTruncate;
  style?: React.CSSProperties;
  onClick?: () => void;
  onNavigate?: string | null;
  children: React.ReactNode;
  className?: string;
}
