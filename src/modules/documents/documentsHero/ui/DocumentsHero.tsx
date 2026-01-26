import styles from './Documents.module.scss';
import { useDocumentsHero } from '../model/useDocumentsHero';
import { HeroWrapper } from '@/components';
import { Typography } from '@/shared/ui';

export const DocumentsHero = () => {
  const { background, name } = useDocumentsHero();
  return (
    <HeroWrapper heroType='secondary' heroPage='about' background={background}>
      <div className={styles['reports-hero__content']}>
        <Typography color='white-100' variant='h1' weight='bold'>
          {name}
        </Typography>
      </div>
    </HeroWrapper>
  );
};
