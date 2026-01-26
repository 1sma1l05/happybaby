import styles from './ProjectDetailsResults.module.scss';
import { useTranslation } from 'react-i18next';
import { ProjectDetailsType } from '@/modules/projectDetails/model';
import { Container, Typography } from '@/shared/ui';
import { useLocalized } from '@/shared/lib/i18n/useLocalized';
import { parseHtmlToTypography } from '@/shared/lib';

interface ProjectDetailsResultsProps {
  projectDetails: ProjectDetailsType;
}

export const ProjectDetailsResults = ({ projectDetails }: ProjectDetailsResultsProps) => {
  const { t } = useTranslation();
  const { tField } = useLocalized();
  const results = tField(projectDetails, 'results');

  if (results) {
    return (
      <section className={styles['project-details-results']}>
        <Container>
          <Typography color='brown' variant='h4' weight='semibold' align='left'>
            {t('projectDetails.results')}
          </Typography>
          <div className={styles['project-details-results__texts']}>
            <Typography color='gray-950' variant='h5' weight='regular'>
              {results && parseHtmlToTypography(results, 'gray-950', 'h5')}
            </Typography>
          </div>
        </Container>
      </section>
    );
  }
};
