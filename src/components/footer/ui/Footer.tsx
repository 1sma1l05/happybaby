import styles from './Footer.module.scss';
import { Contacts, Content, OurDetails, SiteMap } from '../components';
import { useTranslation } from 'react-i18next';
import { Container, Typography } from '@/shared/ui';
import { LogoGeeks } from '@/shared/assets';

export const Footer = () => {
  const { t } = useTranslation();

  return (
    <footer className={styles['footer']}>
      <div className={styles['footer__top-block']}>
        <Container className={styles['footer__container']}>
          <div className={styles['footer__data']}>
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
