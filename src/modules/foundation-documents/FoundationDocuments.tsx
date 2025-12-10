import styles from './FoundationDocuments.module.scss';
import { Container, Typography } from '@/shared/ui';
import { IconDownloadCircle } from '@/shared/assets/icons/Icons';

export const FoundationDocuments = () => {
  const fakeDatas = ['Lorem ipsum dolor sit amet', 'Lorem ipsum dolor sit amet', 'Lorem ipsum dolor sit amet', 'Lorem ipsum dolor sit amet', 'Lorem ipsum dolor sit amet'];

  return (
    <section className={styles['foundation-documents']}>
      <Container className={styles['foundation-documents__container']}>
        <Typography variant='h2' weight='bold' className={styles['foundation-documents__title']}>
          Учредительные документы фонда
        </Typography>
        <div className={styles['foundation-documents__items']}>
          {fakeDatas.map((item) => (
            <div className={styles['foundation-documents__item']}>
              <Typography variant='bodyText1' weight='bold' className={styles['foundation-documents__item-title']}>
                {item}
              </Typography>
              <IconDownloadCircle className={styles['foundation-documents__item-icon']} />
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
};
