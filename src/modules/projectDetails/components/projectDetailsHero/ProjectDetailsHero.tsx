import styles from './ProjectDetailsHero.module.scss';
import { env } from '@/shared/config';
import { Typography } from "@/shared/ui";
import { HeroWrapper } from "@/components";
import { useLocalized } from '@/shared/lib/i18n/useLocalized';
import { useTranslation } from 'react-i18next';
import { ProjectDetailsType } from '../../model';
import projectDetailsHeroBackground from '@/shared/assets/images/project-details-hero-background.jpg';

interface ProjectsDetailsHeroProps {
  projectDetails: ProjectDetailsType
}

export const ProjectsDetailsHero = ({ projectDetails }: ProjectsDetailsHeroProps) => {
  const { t } = useTranslation();
  const background = projectDetails.logo ? env.MEDIA_BASE_URL + projectDetails.logo : projectDetailsHeroBackground;
  const { tField } = useLocalized();
  const title = tField(projectDetails, 'title');
  const description = tField(projectDetails, 'description');

  return (
    <HeroWrapper heroType='primary' heroPage='project-details' background={background}>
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
