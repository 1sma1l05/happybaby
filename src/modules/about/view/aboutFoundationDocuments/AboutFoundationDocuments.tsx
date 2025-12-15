import styles from './AboutFoundationDocuments.module.scss';
import { Container, Typography } from '@/shared/ui';
import { IconDownloadCircle } from '@/shared/assets/icons/Icons';

export const AboutFoundationDocuments = () => {
  const fakeDataFoundationDocuments = [
    {
      id: 0,
      text: 'Lorem ipsum dolor sit amet',
    },
    {
      id: 1,
      text: 'Lorem ipsum dolor sit amet',
    },
    {
      id: 2,
      text: 'Lorem ipsum dolor sit amet',
    },
    {
      id: 3,
      text: 'Lorem ipsum dolor sit amet',
    },
    {
      id: 4,
      text: 'Lorem ipsum dolor sit amet',
    },
  ];

  return (
    <section className={styles['foundation-documents']}>
      <Container className={styles['foundation-documents__container']}>
        <Typography color='brown' variant='h2' weight='bold' className={styles['foundation-documents__title']}>
          Учредительные документы фонда
        </Typography>
        <div className={styles['foundation-documents__items']}>
          {fakeDataFoundationDocuments.map((item) => (
            <div className={styles['foundation-documents__item']}>
              <Typography color='gray-950' variant='h5' weight='bold' className={styles['foundation-documents__item-title']}>
                {item.text}
              </Typography>
              <IconDownloadCircle className={styles['foundation-documents__item-icon']} />
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
};
