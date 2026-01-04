import styles from './DonateDetailsModal.module.scss';
import { FC } from 'react';
import { IconCancelCircle, IconCopy, MainLogo } from '@/shared/assets';
import logoOptima from '@/shared/assets/logos/LogoOptima.png';
import { Typography } from '@/shared/ui';
import { useTranslation } from 'react-i18next';

interface DonateDetailsModalProps {
  toggleModal?: () => void;
}

export const DonateDetailsModal: FC<DonateDetailsModalProps> = ({ toggleModal }) => {
  const { t } = useTranslation();
  return (
    <div className={styles['modal-background']} onClick={toggleModal}>
      <div className={styles['modal']} onClick={(e) => e.stopPropagation()}>
        <div className={styles['modal__header']}>
          <MainLogo className={styles['modal__main-logo']} />
          <IconCancelCircle onClick={toggleModal} />
        </div>
        <div className={styles['modal__content']}>
          <img src={logoOptima} alt='img' className={styles['modal__logo-bank']} />
          <Typography variant='h3' weight='bold' style={{ whiteSpace: 'nowrap' }}>
            {t('donate.yourParticipation')}
          </Typography>
          <Typography variant='h5' weight='medium'>
            {t('donate.impact')}
          </Typography>
        </div>
        <div className={styles['modal__qr']}></div>
        <div className={styles['modal__details']}>
          <div className={styles['modal__item']}>
            <Typography variant='h5' weight='medium' className={styles['modal__item-text']}>
              PC :{' '}
              <Typography variant='bodyText' weight='regular'>
                1091905638320138
              </Typography>
            </Typography>
            <IconCopy />
          </div>
          <div className={styles['modal__item']}>
            <Typography variant='h5' weight='medium' className={styles['modal__item-text']}>
              ИНН :{' '}
              <Typography variant='bodyText' weight='regular'>
                01902201910270
              </Typography>
            </Typography>
            <IconCopy />
          </div>
          <Typography variant='bodyText' weight='regular'>
            Асанбаев Руслан Табалдыевич
          </Typography>
        </div>
      </div>
    </div>
  );
};
