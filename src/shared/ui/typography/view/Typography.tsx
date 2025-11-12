import styles from './Typography.module.scss';
import { FC } from 'react';
import { TypographyProps } from 'shared/ui/typography/types/types';
import classNames from 'classnames';

export const Typography: FC<TypographyProps> = ({
  variant,
  weigth,
  className,
  children,
}) => {
  return (
    <p
      className={classNames(
        styles[variant],
        weigth && styles[weigth],
        className && className,
      )}
    >
      {children}
    </p>
  );
};
