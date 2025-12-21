import styles from './Button.module.scss';
import { ButtonProps } from '../types/types';
import { Typography } from '../../typography/view/Typography';
import { FC } from 'react';
import classNames from 'classnames';
import { useNavigate } from 'react-router-dom';
import { IconArrow } from '@/shared/assets/icons/Icons';

export const Button: FC<ButtonProps> = ({ type, onClick, to, disabled, fullWidth, isShowMore, children, className }) => {
  const navigate = useNavigate();

  const ButtonText = () => {
    switch (type) {
      case 'details':
        return (
          <Typography variant='h5' weight='bold' className={styles[`button--${type}-text`]} align='center'>
            {children ? children : 'Подробнее'}
          </Typography>
        );
      case 'showMore':
        return (
          <Typography variant='h5' weight='bold' className={styles[`button--${type}-text`]}>
            {isShowMore ? (
              <>
                Свернуть <IconArrow direction='up' />
              </>
            ) : (
              <>
                Показать больше <IconArrow direction='down' />
              </>
            )}
          </Typography>
        );
      case 'readMore':
        return (
          <Typography variant='h5' weight='medium' className={styles[`button--${type}-text`]}>
            Читать больше <IconArrow direction='right' />
          </Typography>
        );
      case 'goHome':
        return (
          <Typography variant='bodyText' weight='bold' className={styles[`button--${type}-text`]}>
            Вернуться на главную
          </Typography>
        );
      case 'nav':
        return (
          <Typography variant='h5' weight='bold' className={styles[`button--${type}-text`]}>
            {children}
          </Typography>
        );
      case 'navItem':
        return (
          <Typography variant='h3' weight='bold' className={styles[`button--${type}-text`]}>
            {children}
          </Typography>
        );
    }
  };

  const handleOnClick = () => {
    if (to && onClick) {
      onClick();
      navigate(to);
    } else if (to) {
      navigate(to);
    } else if (onClick) {
      onClick();
    }
  };

  return (
    <button className={classNames(styles.button, styles[`button--${type}`], { [styles.fullWidth]: fullWidth }, className)} onClick={handleOnClick} disabled={disabled}>
      <ButtonText />
    </button>
  );
};
