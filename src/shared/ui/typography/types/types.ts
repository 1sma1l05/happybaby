export type TypographyVariantDesktop = 'h1' | 'h2' | 'h3' | 'h4' | 'h5' | 'bodyText1' | 'bodyText2' | 'bodyText3' | 'bodyText4';

export type TypographyVariantTablet = 'h1' | 'h2' | 'subtitle' | 'textBlock' | 'bodyText1' | 'bodyText2' | 'bodyText3' | 'bodyText4';

export type TypographyVariantMobile = 'h1' | 'h2' | 'h3' | 'subtitle' | 'text' | 'section' | 'sectionTitle' | 'bodyText3' | 'bodyText4';

export type TypographyVariant = TypographyVariantDesktop | TypographyVariantTablet | TypographyVariantMobile;
export type TypographyWeight = 'bold' | 'semibold' | 'medium' | 'regular';
export type TypographyColor = 'gray-300' | 'gray-950' | 'brown-45' | 'brown' | 'white-100';
export type TypographyAlign = 'left' | 'center' | 'right';
export type TypographyTransform = 'uppercase' | 'lowercase' | 'none';
export type TypographyTruncate = number;

export interface TypographyProps {
  variant: TypographyVariant;
  weight: TypographyWeight;
  color?: TypographyColor;
  align?: TypographyAlign;
  transform?: TypographyTransform;
  truncate?: TypographyTruncate;
  style?: React.CSSProperties;
  onClick?: () => void;
  onNavigate?: string | null;
  children: React.ReactNode;
  className?: string;
}
