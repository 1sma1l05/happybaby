export type TypographyVariant =
  | 'h1'
  | 'h2'
  | 'h3'
  | 'h4'
  | 'h5'
  | 'bodyText1'
  | 'bodyText2';

export type TypographyWeight = 'bold' | 'semibold' | 'medium' | 'regular';

export interface TypographyProps {
  variant: TypographyVariant;
  weigth?: TypographyWeight;
  className?: string;
  children: React.ReactNode;
}
