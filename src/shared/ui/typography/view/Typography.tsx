import styles from './Typography.module.scss';
import { type FC, type ReactNode, type JSX } from 'react';
import classNames from 'classnames';
import { useNavigate } from 'react-router-dom';
import type { TypographyProps, TypographyVariant } from '../types/types';
import { stripHtml } from '@/shared/lib/stripHtml';

export const Typography: FC<TypographyProps> = ({
  variant,
  weight,
  color,
  align = 'left',
  transform = 'none',
  truncate,
  status,
  style,
  onClick,
  onNavigate,
  children,
  className,
}) => {
  const navigate = useNavigate();

  const Tags: Record<TypographyVariant, keyof JSX.IntrinsicElements> = {
    h1: 'h1',
    h2: 'h2',
    h3: 'h3',
    h4: 'h4',
    h5: 'h5',
    bodyText: 'p',
    text1: 'p',
    text2: 'p',
  };

  const classNamedGenerated = classNames(
    variant && styles[variant],
    weight && styles[`${variant}--${weight}`],
    color && styles[color],
    transform && styles[transform],
    align && styles[align],
    status && styles[status],
    className,
  );

  const TagName = Tags[variant] || 'p';

  const normalizedChildren: ReactNode =
    typeof children === 'string'
      ? stripHtml(children)
      : children;

  const truncateString = (str: ReactNode, maxNumber: number): ReactNode => {
    if (typeof str === 'string') {
      return str.length <= maxNumber ? str : str.slice(0, maxNumber) + '...';
    }
    return str;
  };

  const onClickFunc = () => {
    if (onNavigate) {
      navigate(onNavigate);
    } else if (onClick) {
      onClick();
    }
  };

  return (
    <TagName onClick={onClickFunc} style={style} className={classNamedGenerated}>
      {truncate
        ? truncateString(normalizedChildren, truncate)
        : normalizedChildren}
    </TagName>
  );
};
