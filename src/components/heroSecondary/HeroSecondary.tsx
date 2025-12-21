import styles from './HeroSecondary.module.scss';
import { Container, Typography } from '@/shared/ui';
import { HeroData } from '@/shared/types';

interface HeroSecondaryProps {
  heroData: HeroData;
}

export const HeroSecondary = ({ heroData }: HeroSecondaryProps) => {
  return (
    <section className={styles['hero-secondary']} style={{ backgroundImage: `url(${heroData.media_item})` }}>
      <Container>
        <div className={styles['hero-secondary__content']}>
          {heroData.note && (
            <Typography color='white-100' variant='bodyText' weight='semibold'>
              {heroData.note}
            </Typography>
          )}
          <Typography color='white-100' variant='h1' weight='bold'>
            {heroData.title}
          </Typography>
        </div>
      </Container>
    </section>
  );
};
