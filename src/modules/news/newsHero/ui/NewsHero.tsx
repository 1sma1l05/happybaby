import styles from './NewsHero.module.scss';
import { useNewsHero } from '../model';
import { Typography } from '@/shared/ui';
import { HeroWrapper } from '@/components';

export const NewsHero = () => {
  const { background, name, description } = useNewsHero();
  return (
    <HeroWrapper heroType='secondary' heroPage='news' background={background}>
      <div className={styles['news-hero__content']}>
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
