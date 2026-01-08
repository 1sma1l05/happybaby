import styles from './Contacts.module.scss';
import { Address } from '../components';
import { useTranslation } from 'react-i18next';
import { Typography } from '@/shared/ui';

export const Contacts = () => {
  const { t } = useTranslation();
  return (
    <div className={styles['footer__contacts']}>
      <Typography color='gray-950' variant='h5' weight='semibold'>
        {t('footer.contacts')}
      </Typography>
      <Address />
    </div>
  );
};
