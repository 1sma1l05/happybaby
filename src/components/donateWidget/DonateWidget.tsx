import styles from './DonateWidget.module.scss';
import donateWidgetImg from '@/shared/assets/images/donate-widget.png';
import { Typography } from '@/shared/ui';
import classNames from 'classnames';
import { FC } from 'react';
import { useTranslation } from 'react-i18next';

interface DonateWidgetProps {
  isMenuOpen: boolean;
  toggleModal?: () => void;
}

export const DonateWidget: FC<DonateWidgetProps> = ({ isMenuOpen, toggleModal }) => {
  const { t } = useTranslation();
  return (
    <div onClick={toggleModal} className={classNames(styles['donate-widget'], isMenuOpen && styles['donate-widget--close'])}>
      <div className={styles['donate-widget__img']}>
        <img src={donateWidgetImg} alt='img' />
      </div>
      <Typography color='brown' variant='bodyText' weight='bold' className={styles['donate-widget__text']}>{t('donate.donateWidget')}</Typography>
    </div>
  );
};
