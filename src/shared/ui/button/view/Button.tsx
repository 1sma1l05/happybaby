import styles from './Button.module.scss';
import { ButtonProps } from '../types/types';
import { Typography } from '../../typography/view/Typography';
import { FC } from 'react';
import classNames from 'classnames';

export const Button: FC<ButtonProps> = ({
  onClick,
  className,
  disabled,
  fullWidth,
  type,
}) => {
  const getText = () => {
    switch (type) {
      case 'details':
        return 'Подробнее';
      case 'showMore':
        return 'Показать больше';
      case 'readMore':
        return 'Читать больше';
      case 'goHome':
        return 'Вернуться на главную';
      default:
        return 'Подробнее';
    }
  };
  return (
    <button
      className={classNames(
        styles.button,
        styles[`button--${type}`],
        { [styles.fullWidth]: fullWidth },
        className,
      )}
      onClick={onClick}
      disabled={disabled}
    >
      <Typography
        variant='bodyText1'
        weight='bold'
        lineHeight='lh120'
        className={styles.button__text}
      >
        {getText()}
      </Typography>
    </button>
  );
};
