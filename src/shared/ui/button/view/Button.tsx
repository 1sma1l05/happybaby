import styles from './Button.module.scss';
import { ButtonProps } from '../types/types';
import { Typography } from '../../typography/view/Typography';
import { FC } from 'react';
import classNames from 'classnames';
import { useNavigate } from 'react-router-dom';

export const Button: FC<ButtonProps> = ({ variant = 'primary', onClick, to, fullWidth, children, className, icon, disabled = false, ...props }) => {
  const navigate = useNavigate();

  const handleOnClick = () => {
    if (to) {
      navigate(to);
    } else if (onClick) {
      onClick();
    }
  };

  return (
    <button disabled={disabled} onClick={handleOnClick} className={classNames(styles.button, styles[variant], { [styles[`${fullWidth}`]]: fullWidth }, className)} {...props}>
      <Typography variant='bodyText1' color='inherit' weight='bold'>
        {children}
      </Typography>
      <div className={styles.ic}>{icon}</div>
    </button>
  );
};
