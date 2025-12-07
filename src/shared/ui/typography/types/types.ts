export type TypographyVariant =
  | 'h1'
  | 'h2'
  | 'h3'
  | 'h4'
  | 'h5'
  | 'bodyText1'
  | 'bodyText2';

export type TypographyWeight = 'bold' | 'semibold' | 'medium' | 'regular';
export type TypographyColor =
  | 'primary'
  | 'secondary'
  | 'gray_300'
  | 'gray_950'
  | 'yellow_50'
  | 'inherit'
  | 'brown';

export type TypographyAlign = 'left' | 'center' | 'right';
export type TypographyTransform =
  | 'uppercase'
  | 'lowercase'
  | 'none'
  | 'capitalize';
export type TypographyTruncate = number;

export interface TypographyProps {
  variant: TypographyVariant;
  weight?: TypographyWeight;
  children: React.ReactNode;
  color?: TypographyColor;
  align?: TypographyAlign;
  transform?: TypographyTransform;
  truncate?: TypographyTruncate;
  className?: string;
  style?: React.CSSProperties;
  onClick?: () => void;
}
