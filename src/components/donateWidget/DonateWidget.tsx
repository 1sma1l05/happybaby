import styles from './DonateWidget.module.scss';
import classNames from 'classnames';
import { useTranslation } from 'react-i18next';
import { Typography } from '@/shared/ui';
import donateWidgetImg from '@/shared/assets/images/donate-widget.png';

interface DonateWidgetProps {
  isOpenDonateWidget: boolean;
  toggleModal: () => void;
  className?: string;
}

export const DonateWidget = ({ isOpenDonateWidget, toggleModal, className }: DonateWidgetProps) => {
  const { t } = useTranslation();
  return (
    <div
      onClick={toggleModal}
      className={classNames(
        styles['donate-widget'],
        !isOpenDonateWidget && styles['donate-widget--close'],
        className,
      )}>
      <div className={styles['donate-widget__img']}>
        <img src={donateWidgetImg} alt='img' />
      </div>
      <Typography
        color='brown'
        variant='bodyText'
        weight='bold'
        className={styles['donate-widget__text']}>
        {t('donate.donateWidget')}
      </Typography>
    </div>
  );
};
