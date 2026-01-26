import styles from './AboutFundItems.module.scss';
import { useAboutFund } from '../../model';
import classNames from 'classnames';
import { Typography } from '@/shared/ui';
import { parseHtmlToTypography } from '@/shared/lib';
import { MissionAndGoalsItemType } from '@/modules/about/missionAndGoals/model';

interface AboutFundItemProps {
  aboutFundItem: MissionAndGoalsItemType;
  slug: string;
}

export const AboutFundItem = ({ aboutFundItem, slug }: AboutFundItemProps) => {
  const { tField } = useAboutFund();
  const { photos } = aboutFundItem;
  const title = tField(aboutFundItem, 'title');
  const description = tField(aboutFundItem, 'description');

  return (
    <div className={classNames(styles['about-fund__item'], styles[`about-fund__item--${slug}`])}>
      <div className={styles['about-fund__item-info']}>
        <Typography
          color='brown'
          variant='h3'
          weight='bold'
          className={styles['about-fund__item-title']}>
          {title}
        </Typography>
        <div className={styles['about-fund__item-description']}>
          {description && parseHtmlToTypography(description, 'gray-950', 'h5')}
        </div>
      </div>
      {photos.length > 1 ? (
        <div className={styles['about-fund__item-img-wrapper']}>
          {photos.map((item, index) => (
            <div
              className={classNames(
                styles['about-fund__item-img'],
                styles[`about-fund__item-img--${String(index)}`],
              )}
              key={index}>
              <img src={item.photo} alt='img' />
            </div>
          ))}
        </div>
      ) : (
        <div className={styles['about-fund__item-img']}>
          <img src={photos[0].photo} alt='img' />
        </div>
      )}
    </div>
  );
};
