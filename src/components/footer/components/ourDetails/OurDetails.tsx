import styles from './OurDetails.module.scss';
import { SocialMediaLinks } from '../content/components';
import { useTranslation } from 'react-i18next';
import { useState } from 'react';
import { Typography } from '@/shared/ui';
import { IconCopy } from '@/shared/assets/icons/Icons';
import { breakpoints, useMediaQuery } from '@/shared/lib';
import { useDonationInfo } from '@/modules/donationInfo/model';
import fakeMap from '@/shared/assets/images/fake-map.jpg';
import checkMark from '@/shared/assets/images/checkmark.png';

export const OurDetails = () => {
  const isMobile = useMediaQuery(breakpoints.mobile);
  const { t } = useTranslation();
  const { donationInfo } = useDonationInfo();
  const [copiedField, setCopiedField] = useState<null | 'inn' | 'current_account'>(null);

  const handleCopy = async (text: string, field: 'inn' | 'current_account') => {
    await navigator.clipboard.writeText(text);
    setCopiedField(field);

    setTimeout(() => setCopiedField(null), 1500);
  };

  return (
    <div className={styles['footer__details']}>
      <Typography
        color='gray-950'
        variant='h5'
        weight='semibold'
        className={styles['footer__details-title']}>
        {t('footer.ourDetails')}
      </Typography>
      <div className={styles['footer__details-items']}>
        {donationInfo.inn && (
          <Typography
            color='gray-950'
            variant='bodyText'
            weight='regular'
            className={styles['footer__details-item']}>
            ИНН {donationInfo.inn}
            {copiedField === 'inn' ? (
              <img src={checkMark} alt='icon' className={styles.checkmark} />
            ) : (
              <IconCopy onClick={() => handleCopy(donationInfo.inn, 'inn')} />
            )}
          </Typography>
        )}
        {donationInfo.current_account && (
          <Typography
            color='gray-950'
            variant='bodyText'
            weight='regular'
            className={styles['footer__details-item']}>
            PC {donationInfo.current_account}
            {copiedField === 'current_account' ? (
              <img src={checkMark} alt='icon' className={styles.checkmark} />
            ) : (
              <IconCopy
                onClick={() => handleCopy(donationInfo.current_account, 'current_account')}
              />
            )}
          </Typography>
        )}
      </div>
      {isMobile && <SocialMediaLinks className={styles['footer__details-social-media-links']} />}
      <div className={styles['footer__details-map']}>
        <img src={fakeMap} alt='img' />
      </div>
    </div>
  );
};
