import styles from './Button.module.scss';
import { ButtonProps } from '../types/types';
import { FC } from 'react';
import classNames from 'classnames';

export const Button: FC<ButtonProps> = ({
  variant = 'primary',
  fullWidth = false,
  children,
  className,
  ...props
}) => {
  return (
    <button
      className={classNames(
        styles.button,
        styles[variant],
        { [styles[`${fullWidth}`]]: fullWidth },
        className,
      )}
      {...props}
    >
      {children}
    </button>
  );
};
