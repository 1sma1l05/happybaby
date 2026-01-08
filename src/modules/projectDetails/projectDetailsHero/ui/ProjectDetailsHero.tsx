import styles from './ProjectDetailsHero.module.scss';
import { HeroWrapper } from "@/components";
import { Typography } from "@/shared/ui";
import { useParams } from 'react-router-dom';
import { useProjectDetailsHero } from '../model';
import { env } from '@/shared/config';
import { useTranslation } from 'react-i18next';
import { useLocalized } from '@/shared/lib/i18n/useLocalized';

export const ProjectsDetailsHero = () => {
  const { slug } = useParams<{ slug: string }>();

  if (!slug) return

  const { projectDetails } = useProjectDetailsHero(slug);
  const { tField } = useLocalized();
  const title = tField(projectDetails, 'title');
  const description = tField(projectDetails, 'description');
  const { t } = useTranslation();

  return (
    <HeroWrapper heroType='primary' heroPage='project-details' background={env.MEDIA_BASE_URL + projectDetails.logo}>
      <div className={styles['project-details-hero__content']}>
        <Typography color='white-100' variant='bodyText' weight='regular'>
          {t('projectDetails.note')}
        </Typography>
        <Typography color='white-100' variant='h1' weight='bold'>
          {title}
        </Typography>
        <Typography color='white-100' variant='h5' weight='regular' className={styles['projects-details-hero__description']}>
          {description}
        </Typography>
      </div>
    </HeroWrapper>
  );
};
