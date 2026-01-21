import styles from './DonateDetailsModal.module.scss';
import { useDonateDetailsModal } from '../model';
import { FC } from 'react';
import { IconCancelCircle, IconCopy, MainLogo } from '@/shared/assets';
import logoOptima from '@/shared/assets/logos/LogoOptima.png';
import { Typography } from '@/shared/ui';
import checkMark from '@/shared/assets/images/checkmark.png';

interface DonateDetailsModalProps {
  toggleModal?: () => void;
}

export const DonateDetailsModal: FC<DonateDetailsModalProps> = ({ toggleModal }) => {
  const { t, founder_name, inn, current_account, qr_code, handleCopy, copiedField } =
    useDonateDetailsModal();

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
        <div className={styles['modal__qr']}>
          <img src={qr_code} alt='img' />
        </div>
        <div className={styles['modal__details']}>
          <div className={styles['modal__item']}>
            <Typography variant='h5' weight='medium' className={styles['modal__item-text']}>
              PC :{' '}
              <Typography variant='bodyText' weight='regular'>
                {current_account}
              </Typography>
            </Typography>
            {copiedField === 'current_account' ? (
              <img src={checkMark} alt='icon' className={styles.checkmark} />
            ) : (
              <IconCopy onClick={() => handleCopy(current_account, 'current_account')} />
            )}
          </div>
          <div className={styles['modal__item']}>
            <Typography variant='h5' weight='medium' className={styles['modal__item-text']}>
              ИНН :{' '}
              <Typography variant='bodyText' weight='regular'>
                {inn}
              </Typography>
            </Typography>
            {copiedField === 'inn' ? (
              <img src={checkMark} alt='icon' className={styles.checkmark} />
            ) : (
              <IconCopy onClick={() => handleCopy(inn, 'inn')} />
            )}
          </div>
          <Typography variant='bodyText' weight='regular'>
            {founder_name}
          </Typography>
          {copiedField === 'current_account' ? (
            <img src={checkMark} alt='icon' className={styles.checkmark} />
          ) : (
            <IconCopy onClick={() => handleCopy(current_account, 'current_account')} />
          )}
        </div>
        <div className={styles['modal__item']}>
          <Typography variant='h5' weight='medium' className={styles['modal__item-text']}>
            ИНН :{' '}
            <Typography variant='bodyText' weight='regular'>
              {inn}
            </Typography>
          </Typography>
          {copiedField === 'inn' ? (
            <img src={checkMark} alt='icon' className={styles.checkmark} />
          ) : (
            <IconCopy onClick={() => handleCopy(inn, 'inn')} />
          )}
        </div>
        <Typography variant='bodyText' weight='regular'>
          {founder_name}
        </Typography>
      </div>
    </div>
  );
};
