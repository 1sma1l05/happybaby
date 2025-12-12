import { Container, Typography } from '@/shared/ui';
import styles from './AboutMediaContacts.module.scss';
import { IconCall, IconMail } from '@/shared/assets';
// import { useResponsiveVariant } from '@/shared/lib/media/getResponsiveVariant';

export const AboutMediaContacts = () => {
    return (
        <section className={styles['media-contacts']}>
            <Container className={styles['media-contacts__container']}>
                <Typography variant='h2' weight='semibold' className={styles['media-contacts__title']}>Контакты для СМИ</Typography>
                <div className={styles['media-contacts__items']}>
                    <div className={styles['media-contacts__item']}>
                        {/* <Typography variant={useResponsiveVariant('h4', 'textBlock', 'section')} weight='regular' className={styles['media-contacts__item-text']}>Пресс - секретарь фонда - Сергей Сергеевич Сергеев</Typography> */}
                    </div>
                    <div className={styles['media-contacts__item']}>
                        <IconMail />
                        {/* <Typography variant={useResponsiveVariant('h4', 'textBlock', 'section')} weight='regular' className={styles['media-contacts__item-text']}>obf.radost.rebenka2025@gmail.com</Typography> */}
                    </div>
                    <div className={styles['media-contacts__item']}>
                        <IconCall />
                        {/* <Typography variant={useResponsiveVariant('h4', 'textBlock', 'section')} weight='regular' className={styles['media-contacts__item-text']}>(+996)550975976</Typography> */}
                    </div>
                </div>
            </Container>
        </section>
    );
};

