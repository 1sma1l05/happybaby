import styles from '../../ui/Contacts.module.scss';
import { Typography } from '@/shared/ui';
import { IconCall, IconLocation, IconMail } from '@/shared/assets';
import { useAddress } from '@/components/footer/model';

export const Address = () => {
  const { address, tField } = useAddress();
  const legal_address = tField(address, 'legal_address');

  return (
    <ul className={styles['footer__contacts-items']}>
      {legal_address && (
        <Typography
          color='gray-950'
          variant='bodyText'
          weight='regular'
          className={styles['footer__contacts-item']}
          onNavigate='/'>
          <IconLocation className={styles['footer__contacts-item-icon']} />
          {legal_address}
        </Typography>
      )}
      {address.email && (
        <Typography
          color='gray-950'
          variant='bodyText'
          weight='regular'
          className={styles['footer__contacts-item']}
          onNavigate='/'>
          <IconMail className={styles['footer__contacts-item-icon']} />
          {address.email}
        </Typography>
      )}
      {address.phone && (
        <Typography
          color='gray-950'
          variant='bodyText'
          weight='regular'
          className={styles['footer__contacts-item']}
          onNavigate='/'>
          <IconCall className={styles['footer__contacts-item-icon']} />
          {address.phone}
        </Typography>
      )}
    </ul>
  );
};
