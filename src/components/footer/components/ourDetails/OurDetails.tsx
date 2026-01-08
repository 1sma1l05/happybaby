import styles from './OurDetails.module.scss';
import { SocialMediaLinks } from '../content/components';
import { useTranslation } from 'react-i18next';
import { Typography } from '@/shared/ui';
import { IconCopy } from '@/shared/assets/icons/Icons';
import { breakpoints, useMediaQuery } from '@/shared/lib';
import { useDonationInfo } from '@/modules/donationInfo/model';
import fakeMap from '@/shared/assets/images/fake-map.jpg';

export const OurDetails = () => {
  const isMobile = useMediaQuery(breakpoints.mobile);
  const { t } = useTranslation();
  const { donationInfo } = useDonationInfo();

  return (
    <div className={styles['footer__details']}>
      <Typography color='gray-950' variant='h5' weight='semibold' className={styles['footer__details-title']}>
        {t('footer.ourDetails')}
      </Typography>
      <div className={styles['footer__details-items']}>
        <Typography color='gray-950' variant='bodyText' weight='regular' className={styles['footer__details-item']}>
          ИНН {donationInfo.inn}
          <IconCopy />
        </Typography>
        <Typography color='gray-950' variant='bodyText' weight='regular' className={styles['footer__details-item']}>
          PC {donationInfo.current_account}
          <IconCopy />
        </Typography>
      </div>
      {isMobile && <SocialMediaLinks className={styles['footer__details-social-media-links']} />}
      <div className={styles['footer__details-map']}>
        <img src={fakeMap} alt='img' />
      </div>
    </div>
  );
};
