import styles from './AboutMediaContacts.module.scss';
import { Container, Typography } from '@/shared/ui';
import { IconCall, IconMail } from '@/shared/assets';

const fakeDataMediaContacts = {
  name: 'Пресс - секретарь фонда - Сергей Сергеевич Сергеев',
  email: 'obf.radost.rebenka2025@gmail.com',
  phone: '(+996)550975976',
};

export const AboutMediaContacts = () => {
  return (
    <section className={styles['media-contacts']}>
      <Container>
        <Typography color='brown' variant='h2' weight='semibold' className={styles['media-contacts__title']}>
          Контакты для СМИ
        </Typography>
        <div className={styles['media-contacts__items']}>
          <div className={styles['media-contacts__item']}>
            <Typography color='gray-950' variant='h4' weight='regular' className={styles['media-contacts__item-text']}>
              {fakeDataMediaContacts.name}
            </Typography>
          </div>
          <div className={styles['media-contacts__item']}>
            <IconMail />
            <Typography color='gray-950' variant='h4' weight='regular' className={styles['media-contacts__item-text']}>
              {fakeDataMediaContacts.email}
            </Typography>
          </div>
          <div className={styles['media-contacts__item']}>
            <IconCall />
            <Typography color='gray-950' variant='h4' weight='regular' className={styles['media-contacts__item-text']}>
              {fakeDataMediaContacts.phone}
            </Typography>
          </div>
        </div>
      </Container>
    </section>
  );
};
