import styles from './AboutHero.module.scss';
import { Typography } from '@/shared/ui';
import { HeroWrapper } from '@/components';
import { useAboutHero } from '../model';

export const AboutHero = () => {
  const { background, name, description } = useAboutHero();
  return (
    <HeroWrapper heroType='primary' heroPage='about' background={background}>
      <div className={styles['about-hero__content']}>
        <Typography color='white-100' variant='h1' weight='bold'>
          {name}
        </Typography>
        <Typography color='white-100' variant='h5' weight='regular' className={styles['about-hero__description']}>
          {description}
        </Typography>
      </div>
    </HeroWrapper>
  );
};
