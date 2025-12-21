import styles from './ProjectDetailsFundraising.module.scss';
import { useProjectDetailsFundraising } from '../model/useProjectDetailsFundraising';
import { Container, Typography } from '@/shared/ui';

export const ProjectDetailsFundraising = () => {
  const { data, isTablet } = useProjectDetailsFundraising();

  const title = (
    <Typography variant='h2' weight='semibold' className={styles['project-details-fundraising__title']}>
      {data.title}
    </Typography>
  );
  return (
    <section className={styles['project-details-fundraising']}>
      <Container className={styles['project-details-fundraising__container']}>
        {isTablet && title}
        <div className={styles['project-details-fundraising__content']}>
          <div className={styles['project-details-fundraising__info']}>
            {!isTablet && title}
            <div className={styles['project-details-fundraising__items']}>
              <div className={styles['project-details-fundraising__item']}>
                <Typography variant='h4' weight='semibold' className={styles['project-details-fundraising__item-title']}>
                  {data.goals.title}
                </Typography>
                <Typography variant='h5' weight='regular' className={styles['project-details-fundraising__item-text']}>
                  {data.goals.text}
                </Typography>
              </div>
              <div className={styles['project-details-fundraising__item']}>
                <Typography variant='h4' weight='semibold' className={styles['project-details-fundraising__item-title']}>
                  {data.targetAudience.title}
                </Typography>
                <Typography variant='h5' weight='regular' className={styles['project-details-fundraising__item-text']}>
                  {data.targetAudience.text}
                </Typography>
              </div>
              <div className={styles['project-details-fundraising__item']}>
                <Typography variant='h4' weight='semibold' className={styles['project-details-fundraising__item-title']}>
                  {data.date.title}
                </Typography>
                <Typography variant='h5' weight='regular' className={styles['project-details-fundraising__item-text']}>
                  {data.date.text}
                </Typography>
              </div>
              <div className={styles['project-details-fundraising__item']}>
                <Typography variant='h4' weight='semibold' className={styles['project-details-fundraising__item-title']}>
                  {data.projectStatus.title}
                </Typography>
                <Typography variant='h5' weight='regular' status='in_progress'>
                  {data.projectStatus.text}
                </Typography>
              </div>
            </div>
          </div>
          <div className={styles['project-details-fundraising__image']}>
            <img src={data.image} alt='image' />
          </div>
        </div>
      </Container>
    </section>
  );
};
