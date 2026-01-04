import styles from './Footer.module.scss';
import { Container, Typography } from '@/shared/ui';
import { LogoGeeks } from '@/shared/assets';
import { useMediaQuery } from '@/shared/lib';
import { breakpoints } from '@/shared/lib/media/breakpoints';
import { useTranslation } from 'react-i18next';
import { Contacts, Content, OurDetails, SiteMap } from './components';

export const Footer = () => {
  const isMobile = useMediaQuery(breakpoints.mobile);
  const { t } = useTranslation();

  const fakeDataFooterContacts = [
    {
      addresses: ['Г. Кант, ул. Восточная 18А'],
    },
    {
      emails: ['obf.radost.rebenka2025@gmail.com'],
    },
    {
      phones: ['(+996)550975976', '(+996)501975976'],
    }
  ];

  return (
    <footer className={styles.footer}>
      <div className={styles['footer__top-block']}>
        <Container className={styles.footer__container}>
          <div className={styles.footer__data}>
            <Content />
            <SiteMap />
            <Contacts />
            <OurDetails />
          </div>
          <Typography color='gray-950' variant='bodyText' weight='regular' className={styles['footer__text']}>
            {t('footer.copyright')}
          </Typography>
        </Container>
      </div>
      <div className={styles['footer__bottom-block']}>
        <Typography color='brown' variant='h5' weight='regular' className={styles['footer__copyright']}>
          MADE BY GEEKSPRO
          <LogoGeeks />
        </Typography>
      </div>
    </footer>
  );
};
