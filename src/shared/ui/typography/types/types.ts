export type TypographyVariant =
  | 'h1'
  | 'h2'
  | 'h3'
  | 'h4'
  | 'h5'
  | 'bodyText1'
  | 'bodyText2'
  | 'bodyText3'
  | 'bodyText4';
export type TypographyWeight = 'bold' | 'semibold' | 'medium' | 'regular';
export type TypographyLineHeight = 'lh100' | 'lh120' | 'lh140' | 'lh160';
export type TypographyColor =
  | 'gray-300'
  | 'gray-950'
  | 'brown-45'
  | 'brown'
  | 'white-100';
export type TypographyAlign = 'left' | 'center' | 'right';
export type TypographyTransform = 'uppercase' | 'lowercase' | 'none';
export type TypographyTruncate = number;

export interface TypographyProps {
  variant: TypographyVariant;
  weight?: TypographyWeight;
  lineHeight?: TypographyLineHeight;
  color?: TypographyColor;
  children: React.ReactNode;
  align?: TypographyAlign;
  transform?: TypographyTransform;
  truncate?: TypographyTruncate;
  className?: string;
  style?: React.CSSProperties;
  onClick?: () => void;
  onNavigate?: string | null;
}
