import styles from './NewsDetailsHero.module.scss';
import { Typography } from '@/shared/ui';
import { HeroWrapper } from "@/components";
import { useLocalized } from '@/shared/lib/i18n/useLocalized';
import { PublicationDetailsType } from "../../model";
import newsDetailsHeroBackground from '@/shared/assets/images/news-details-hero-background.jpg';

interface NewsDetailsHeroProps {
  newsDetails: PublicationDetailsType
}

export const NewsDetailsHero = ({ newsDetails }: NewsDetailsHeroProps) => {
  const { cover } = newsDetails;
  const background = cover ? cover : newsDetailsHeroBackground;
  const { tField } = useLocalized();
  const title = tField(newsDetails, 'title');

  return (
    <HeroWrapper heroType="secondary" heroPage="news-details" background={background}>
      <div className={styles['news-details__content']}>
        <Typography color='white-100' variant='h4' weight='semibold'>Новости</Typography>
        <Typography color='white-100' variant='h2' weight='bold' className={styles['news-details__title']}>{title}</Typography>
      </div>
    </HeroWrapper>
  )
};
