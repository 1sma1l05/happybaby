import styles from './ProjectDetailsFundraising.module.scss';
import { ProjectDetailsType } from '../../model';
import { ProjectDetailsMediaType } from '../projectDetailsSlider/model';
import { useTranslation } from 'react-i18next';
import { useLocalized } from '@/shared/lib/i18n/useLocalized';
import { Container, Typography } from '@/shared/ui';
import projectDetailsImageFirst from '@/shared/assets/images/project-details-image-first.jpg';
import { breakpoints, parseHtmlToTypography, useMediaQuery } from '@/shared/lib';

interface ProjectDetailsFundraisingProps {
  projectDetails: ProjectDetailsType;
  projectDetailsMedia: ProjectDetailsMediaType[];
}

export const ProjectDetailsFundraising = ({
  projectDetails,
  projectDetailsMedia,
}: ProjectDetailsFundraisingProps) => {
  const isTablet = useMediaQuery(breakpoints.tablet);
  const { t } = useTranslation();
  const { start_date, status } = projectDetails;
  const { tField } = useLocalized();
  const description = tField(projectDetails, 'description');
  const goals = tField(projectDetails, 'goals');
  const target_audience = tField(projectDetails, 'target_audience');
  const displayPhoto =
    projectDetailsMedia.length > 0 ? projectDetailsMedia[0].file : projectDetailsImageFirst;

  const getStatusText = () => {
    switch (status) {
      case 'planned':
        return 'Запланирован';
      case 'in_progress':
        return 'В работе';
      case 'done':
        return 'Завершён';
      default:
        return '';
    }
  };

  const title = (
    <Typography
      variant='h2'
      weight='semibold'
      className={styles['project-details-fundraising__title']}>
      {t('projectDetails.title')}
    </Typography>
  );

  return (
    <section className={styles['project-details-fundraising']}>
      <Container className={styles['project-details-fundraising__container']}>
        {description && (
          <Typography
            color='gray-950'
            variant='h5'
            weight='regular'
            className={styles['project-details-fundraising__description']}>
            {description}
          </Typography>
        )}
        {isTablet && title}
        <div className={styles['project-details-fundraising__content']}>
          <div className={styles['project-details-fundraising__info']}>
            {!isTablet && title}
            <div className={styles['project-details-fundraising__items']}>
              {goals && (
                <div className={styles['project-details-fundraising__item']}>
                  <Typography
                    variant='h4'
                    weight='semibold'
                    className={styles['project-details-fundraising__item-title']}>
                    Цели
                  </Typography>
                  <Typography
                    variant='h5'
                    weight='regular'
                    className={styles['project-details-fundraising__item-text']}>
                    {goals && parseHtmlToTypography(goals, 'gray-950', 'h5')}
                  </Typography>
                </div>
              )}
              {target_audience && (
                <div className={styles['project-details-fundraising__item']}>
                  <Typography
                    variant='h4'
                    weight='semibold'
                    className={styles['project-details-fundraising__item-title']}>
                    Целевая аудитория
                  </Typography>
                  <Typography
                    variant='h5'
                    weight='regular'
                    className={styles['project-details-fundraising__item-text']}>
                    {target_audience && parseHtmlToTypography(target_audience, 'gray-950', 'h5')}
                  </Typography>
                </div>
              )}
              {start_date && (
                <div className={styles['project-details-fundraising__item']}>
                  <Typography
                    variant='h4'
                    weight='semibold'
                    className={styles['project-details-fundraising__item-title']}>
                    Дата
                  </Typography>
                  <Typography
                    variant='h5'
                    weight='regular'
                    className={styles['project-details-fundraising__item-text']}>
                    {start_date}
                  </Typography>
                </div>
              )}
              {status && (
                <div className={styles['project-details-fundraising__item']}>
                  <Typography
                    variant='h4'
                    weight='semibold'
                    className={styles['project-details-fundraising__item-title']}>
                    Статус проекта
                  </Typography>
                  <Typography variant='h5' weight='regular' status={status}>
                    {getStatusText()}
                  </Typography>
                </div>
              )}
            </div>
          </div>
          <div className={styles['project-details-fundraising__image']}>
            <img src={displayPhoto} alt='image' />
          </div>
        </div>
      </Container>
    </section>
  );
};
