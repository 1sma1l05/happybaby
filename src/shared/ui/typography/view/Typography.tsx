import styles from './Typography.module.scss';
import { type FC, type ReactNode, type JSX } from 'react';
import classNames from 'classnames';
import { useNavigate } from 'react-router-dom';
import type { TypographyProps, TypographyVariant } from '../types/types';

export const Typography: FC<TypographyProps> = (props) => {
  const {
    variant,
    weight,
    lineHeight,
    color,
    children,
    align = 'left',
    transform = 'none',
    truncate,
    className,
    style,
    onClick,
    onNavigate,
  } = props;
  const navigate = useNavigate();

  const Tags: Record<TypographyVariant, keyof JSX.IntrinsicElements> = {
    h1: 'h1',
    h2: 'h2',
    h3: 'h3',
    h4: 'h4',
    h5: 'h5',
    bodyText1: 'p',
    bodyText2: 'p',
    bodyText3: 'p',
    bodyText4: 'p',
  };

  const classNamedGenerated = classNames(
    styles[variant],
    weight && styles[weight],
    lineHeight && styles[lineHeight],
    color && styles[color],
    styles[transform],
    styles[align],
    onNavigate && styles.navigate,
    className,
  );

  const TagName = Tags[variant];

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
    <TagName
      onClick={onClickFunc}
      className={classNamedGenerated}
      style={style}
    >
      {truncate ? truncateString(children, truncate) : children}
    </TagName>
  );
};
