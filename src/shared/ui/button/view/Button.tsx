import styles from './Button.module.scss';
import { ButtonProps } from '../types/types';
import { Typography } from '../../typography/view/Typography';
import { FC } from 'react';
import classNames from 'classnames';
import { useNavigate } from 'react-router-dom';
import { IconArrow, Spiner } from '@/shared/assets/icons/Icons';
import { useTranslation } from 'react-i18next';

export const Button: FC<ButtonProps> = ({ type, onClick, to, isLoading, disabled, fullWidth, children, className }) => {
  const navigate = useNavigate();
  const { t } = useTranslation();

  const ButtonText = () => {
    switch (type) {
      case 'donate':
        return (
          <Typography variant='h5' weight='bold' className={styles[`button--${type}-text`]} align='center'>
            {t('button.donate')}
          </Typography>
        );
      case 'details':
        return (
          <Typography variant='h5' weight='bold' className={styles[`button--${type}-text`]} align='center'>
            {t('button.details')}
          </Typography>
        );
      case 'showMore':
        return (
          <Typography variant='h5' weight='bold' className={styles[`button--${type}-text`]}>
            {t('button.showMore')} {isLoading ? <Spiner /> : <IconArrow direction='down' />}
          </Typography>
        );
      case 'readMore':
        return (
          <Typography variant='h5' weight='medium' className={styles[`button--${type}-text`]}>
            {children || t('button.readMore')} <IconArrow direction='right' />
          </Typography>
        );
      case 'goHome':
        return (
          <Typography variant='bodyText' weight='bold' className={styles[`button--${type}-text`]}>
            {t('button.goHome')}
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
