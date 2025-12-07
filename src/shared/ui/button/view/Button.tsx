import styles from './Button.module.scss';
import { ButtonProps } from '../types/types';
import { Typography } from '../../typography/view/Typography';
import { FC } from 'react';
import classNames from 'classnames';

export const Button: FC<ButtonProps> = ({
  variant = 'primary',
  fullWidth = false,
  children,
  icon,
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
      <Typography variant='bodyText1' color='inherit' weight='bold'>
        {children}
      </Typography>
      <div className={styles.ic}>{icon}</div>
    </button>
  );
};
