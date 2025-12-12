import { Container, Typography } from '@/shared/ui';
import styles from './AboutFoundationDocuments.module.scss';
import { IconDownloadCircle } from '@/shared/assets/icons/Icons';
// import { useResponsiveVariant } from '@/shared/lib/media/getResponsiv    eVariant';

export const AboutFoundationDocuments = () => {
    const fakeDatas = ['Lorem ipsum dolor sit amet', 'Lorem ipsum dolor sit amet', 'Lorem ipsum dolor sit amet', 'Lorem ipsum dolor sit amet', 'Lorem ipsum dolor sit amet']

    return (
        <section className={styles['foundation-documents']}>
            <Container className={styles['foundation-documents__container']}>
                <Typography variant='h2' weight='bold' className={styles['foundation-documents__title']}>Учредительные документы фонда</Typography>
                <div className={styles['foundation-documents__items']}>
                    {
                        fakeDatas.map(item => (
                            <div className={styles['foundation-documents__item']}>
                                {/* <Typography variant={useResponsiveVariant('bodyText1', 'bodyText1', 'text')} weight='bold' className={styles['foundation-documents__item-title']}>{item}</Typography> */}
                                <IconDownloadCircle className={styles['foundation-documents__item-icon']} />
                            </div>
                        ))
                    }
                </div>
            </Container>
        </section>
    );
};
