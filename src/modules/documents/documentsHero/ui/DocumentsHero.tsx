import styles from './Documents.module.scss';
import { useDocumentsHero } from '../model/useDocumentsHero';
import { HeroWrapper } from '@/components';
import { Typography } from '@/shared/ui';

export const DocumentsHero = () => {
  const { background, name, description } = useDocumentsHero();
  return (
    <HeroWrapper heroType='secondary' heroPage='about' background={background}>
      <div className={styles['reports-hero__content']}>
        {name && (
          <Typography color='white-100' variant='h1' weight='bold'>
            {name}
          </Typography>
        )}
        {description && (
          <Typography color='white-100' variant='h5' weight='regular'>
            {description}
          </Typography>
        )}
      </div>
    </HeroWrapper>
  );
};
