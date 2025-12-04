import styles from './Typography.module.scss';
import { type FC, type ReactNode, type JSX } from 'react';
import classNames from 'classnames';
import { useNavigate } from 'react-router-dom';
import type { TypographyProps, TypographyVariant } from '../types/types';

export const Typography: FC<TypographyProps> = (props) => {
  const { variant, weight, color, align = 'left', transform = 'none', truncate, style, onClick, onNavigate, children, className } = props;
  const navigate = useNavigate();

  const Tags: Record<TypographyVariant, keyof JSX.IntrinsicElements> = {
    h1: 'h1',
    h2: 'h2',
    h3: 'h3',
    h4: 'h4',
    h5: 'h5',
    bodyText1: 'p',
    bodyText2: 'span',
    bodyText3: 'span',
    bodyText4: 'span',
    subtitle: 'h6',
    textBlock: 'p',
    text: 'span',
    section: 'section',
    sectionTitle: 'h2',
  };

  const classNamedGenerated = classNames(styles[variant], weight && styles[`${variant}--${weight}`], color && styles[color], transform && styles[transform], align && styles[align], className);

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
    <TagName onClick={onClickFunc} className={classNamedGenerated} style={style}>
      {truncate ? truncateString(children, truncate) : children}
    </TagName>
  );
};
