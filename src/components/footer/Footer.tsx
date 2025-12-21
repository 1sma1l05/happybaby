import styles from './Footer.module.scss';
import { Socials } from '../../shared/ui/socials/Socials';
import classNames from 'classnames';
import { Container, Typography } from '@/shared/ui';
import { IconCall, IconCopy, IconLocation, IconMail, LogoGeeks, MainLogo } from '@/shared/assets';
import fakeMap from '@/shared/assets/images/fake-map.jpg';
import { useMediaQuery } from '@/shared/lib';
import { breakpoints } from '@/shared/lib/media/breakpoints';
import { headerNav } from '@/shared/consts/consts';

export const Footer = () => {
  const isMobile = useMediaQuery(breakpoints.mobile);

  const fakeDataFooterContacts = [
    {
      addresses: ['Г. Кант, ул. Восточная 18А'],
    },
    {
      emails: ['obf.radost.rebenka2025@gmail.com'],
    },
    {
      phones: ['(+996)550975976', '(+996)501975976'],
    },
  ];

  return (
    <footer className={styles.footer}>
      <div className={styles['footer__top-block']}>
        <Container className={styles.footer__container}>
          <div className={styles.footer__data}>
            <div className={styles.footer__content}>
              <MainLogo className={styles['footer__main-logo']} />
              {!isMobile && <Socials />}
            </div>
            <div className={classNames(styles.footer__sitemap, styles.footer__column)}>
              <Typography color='gray-950' variant='h5' weight='semibold' className={classNames(styles['footer__sitemap-title'], styles['footer__column-title'])}>
                Карта сайта
              </Typography>
              <ul className={classNames(styles['footer__sitemap-items'], styles['footer__column-items'])}>
                {headerNav.map((item) => (
                  <Typography
                    color='gray-950'
                    variant='bodyText'
                    weight='regular'
                    className={classNames(styles['footer__sitemap-item'], styles['footer__column-item'])}
                    onNavigate={item.to}
                    key={item.id}>
                    {item.title}
                  </Typography>
                ))}
              </ul>
            </div>
            <div className={classNames(styles.footer__contacts, styles.footer__column)}>
              <Typography color='gray-950' variant='h5' weight='semibold' className={classNames(styles['footer__contacts-title'], styles['footer__column-title'])}>
                Контакты
              </Typography>
              <ul className={classNames(styles['footer__contacts-items'], styles['footer__column-items'])}>
                {fakeDataFooterContacts.map((item) => {
                  const key = Object.keys(item)[0];
                  const value = Object.values(item)[0];
                  const IconContacts = () => {
                    if (key === 'addresses') {
                      return <IconLocation className={styles['footer__contacts-icon']} />;
                    } else if (key === 'emails') {
                      return <IconMail className={styles['footer__contacts-icon']} />;
                    } else if (key === 'phones') {
                      return <IconCall className={styles['footer__contacts-icon']} />;
                    }
                  };
                  return value.map((i: string, index: number) => (
                    <Typography
                      color='gray-950'
                      variant='bodyText'
                      weight='regular'
                      className={classNames(styles['footer__contacts-item'], styles['footer__column-item'])}
                      onNavigate='/'
                      key={index}>
                      <IconContacts />
                      {i}
                    </Typography>
                  ));
                })}
              </ul>
            </div>
            <div className={classNames(styles.footer__details, styles.footer__column)}>
              <Typography color='gray-950' variant='h5' weight='semibold' className={classNames(styles['footer__details-title'], styles['footer__column-title'])}>
                Наши реквизиты
              </Typography>
              <div className={classNames(styles['footer__details-items'], styles['footer__column-items'])}>
                <Typography color='gray-950' variant='bodyText' weight='regular' className={classNames(styles['footer__details-item'], styles['footer__column-item'])}>
                  ИНН 01902201910270
                  <IconCopy />
                </Typography>
                <Typography color='gray-950' variant='bodyText' weight='regular' className={classNames(styles['footer__details-item'], styles['footer__column-item'])}>
                  PC 1091905638320138
                  <IconCopy />
                </Typography>
              </div>
              {isMobile && <Socials />}
              <div className={styles['footer__details-map']}>
                <img src={fakeMap} alt='img' />
              </div>
            </div>
          </div>
          <Typography color='gray-950' variant='bodyText' weight='regular' className={styles['footer__text']}>
            © 2025. Все права защищены. Политика конфиденциальности.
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
