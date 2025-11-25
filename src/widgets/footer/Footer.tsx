import styles from './Footer.module.scss';
import { Link } from 'react-router-dom';
import classNames from 'classnames';
import { Container, Typography } from '@/shared/ui';
import {
  IconCall,
  IconCopy,
  IconFacebook,
  IconInstagram,
  IconLocation,
  IconMail,
  IconTelegram,
  IconTikTok,
  IconWhatsapp,
  LogoGeeks,
  MainLogo,
} from '@/shared/assets';
import fakeMap from '@/shared/assets/images/fake-map.jpg';

export const Footer = () => {
  return (
    <footer className={styles.footer}>
      <div className={styles['footer__top-block']}>
        <Container className={styles.footer__container}>
          <div className={styles.footer__data}>
            <div className={styles.footer__content}>
              <MainLogo className={styles['footer__main-logo']} />
              <div className={styles.footer__socials}>
                <Link to='/' className={styles['footer__socials-item']}>
                  <IconInstagram className={styles['footer__item-icon']} />
                </Link>
                <Link to='/' className={styles['footer__socials-item']}>
                  <IconTikTok className={styles['footer__item-icon']} />
                </Link>
                <Link to='/' className={styles['footer__socials-item']}>
                  <IconFacebook className={styles['footer__item-icon']} />
                </Link>
                <Link to='/' className={styles['footer__socials-item']}>
                  <IconWhatsapp className={styles['footer__item-icon']} />
                </Link>
                <Link to='/' className={styles['footer__socials-item']}>
                  <IconTelegram className={styles['footer__item-icon']} />
                </Link>
              </div>
            </div>
            <div
              className={classNames(
                styles.footer__sitemap,
                styles.footer__column,
              )}
            >
              <Typography
                variant='bodyText1'
                weight='semibold'
                className={classNames(
                  styles['footer__sitemap-title'],
                  styles['footer__column-title'],
                )}
              >
                Карта сайта
              </Typography>
              <ul
                className={classNames(
                  styles['footer__sitemap-items'],
                  styles['footer__column-items'],
                )}
              >
                <Typography
                  variant='bodyText2'
                  weight='regular'
                  className={classNames(
                    styles['footer__sitemap-item'],
                    styles['footer__column-item'],
                  )}
                  onNavigate='/'
                >
                  О Фонде
                </Typography>
                <Typography
                  variant='bodyText2'
                  weight='regular'
                  className={classNames(
                    styles['footer__sitemap-item'],
                    styles['footer__column-item'],
                  )}
                  onNavigate='/'
                >
                  Проекты
                </Typography>
                <Typography
                  variant='bodyText2'
                  weight='regular'
                  className={classNames(
                    styles['footer__sitemap-item'],
                    styles['footer__column-item'],
                  )}
                  onNavigate='/'
                >
                  Новости и события
                </Typography>
                <Typography
                  variant='bodyText2'
                  weight='regular'
                  className={classNames(
                    styles['footer__sitemap-item'],
                    styles['footer__column-item'],
                  )}
                  onNavigate='/'
                >
                  Отчеты
                </Typography>
                <Typography
                  variant='bodyText2'
                  weight='regular'
                  className={classNames(
                    styles['footer__sitemap-item'],
                    styles['footer__column-item'],
                  )}
                  onNavigate='/'
                >
                  Галерея
                </Typography>
              </ul>
            </div>
            <div
              className={classNames(
                styles.footer__contacts,
                styles.footer__column,
              )}
            >
              <Typography
                variant='bodyText1'
                weight='semibold'
                className={classNames(
                  styles['footer__contacts-title'],
                  styles['footer__column-title'],
                )}
              >
                Контакты
              </Typography>
              <ul
                className={classNames(
                  styles['footer__contacts-items'],
                  styles['footer__column-items'],
                )}
              >
                <Typography
                  variant='bodyText2'
                  weight='regular'
                  className={classNames(
                    styles['footer__contacts-item'],
                    styles['footer__column-item'],
                  )}
                  onNavigate='/'
                >
                  <IconLocation className={styles['footer__contacts-icon']} />
                  Г. Кант, ул. Восточная 18А
                </Typography>
                <Typography
                  variant='bodyText2'
                  weight='regular'
                  className={classNames(
                    styles['footer__contacts-item'],
                    styles['footer__column-item'],
                  )}
                  onNavigate='/'
                >
                  <IconMail className={styles['footer__contacts-icon']} />
                  obf.radost.rebenka2025@gmail.com
                </Typography>
                <Typography
                  variant='bodyText2'
                  weight='regular'
                  className={classNames(
                    styles['footer__contacts-item'],
                    styles['footer__column-item'],
                  )}
                  onNavigate='/'
                >
                  <IconCall className={styles['footer__contacts-icon']} />
                  (+996)550975976
                </Typography>
                <Typography
                  variant='bodyText2'
                  weight='regular'
                  className={classNames(
                    styles['footer__contacts-item'],
                    styles['footer__column-item'],
                  )}
                  onNavigate='/'
                >
                  <IconCall className={styles['footer__contacts-icon']} />
                  (+996)501975976
                </Typography>
              </ul>
            </div>
            <div
              className={classNames(
                styles.footer__details,
                styles.footer__column,
              )}
            >
              <Typography
                variant='bodyText1'
                weight='semibold'
                className={classNames(
                  styles['footer__details-title'],
                  styles['footer__column-title'],
                )}
              >
                Наши реквизиты
              </Typography>
              <div
                className={classNames(
                  styles['footer__details-items'],
                  styles['footer__column-items'],
                )}
              >
                <Typography
                  variant='bodyText2'
                  weight='regular'
                  className={classNames(
                    styles['footer__details-item'],
                    styles['footer__column-item'],
                  )}
                >
                  ИНН 01902201910270
                  <IconCopy />
                </Typography>
                <Typography
                  variant='bodyText2'
                  weight='regular'
                  className={classNames(
                    styles['footer__details-item'],
                    styles['footer__column-item'],
                  )}
                >
                  PC 1091905638320138
                  <IconCopy />
                </Typography>
              </div>
              <div className={styles['footer__details-map']}>
                <img src={fakeMap} alt='img' />
              </div>
            </div>
          </div>
          <Typography
            variant='bodyText2'
            weight='regular'
            className={styles.footer__text}
          >
            © 2025. Все права защищены. Политика конфиденциальности.
          </Typography>
        </Container>
      </div>
      <div className={styles['footer__bottom-block']}>
        <Typography
          variant='bodyText1'
          weight='semibold'
          className={styles.footer__copyright}
        >
          MADE BY GEEKSPRO
          <LogoGeeks />
        </Typography>
      </div>
    </footer>
  );
};
