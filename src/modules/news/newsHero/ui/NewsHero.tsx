import styles from './NewsHero.module.scss';
import { Typography } from '@/shared/ui';
import { useNewsHero } from '../model';
import { HeroWrapper } from '@/components';

export const NewsHero = () => {
  const { background, name } = useNewsHero();
  return (
    <HeroWrapper heroType='secondary' heroPage='about' background={background}>
      <div className={styles['news-hero__content']}>
        <Typography color='white-100' variant='h1' weight='bold'>
          {name}
        </Typography>
      </div>
    </HeroWrapper>
  )
};
