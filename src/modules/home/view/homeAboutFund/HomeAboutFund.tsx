import styles from './HomeAboutFund.module.scss';
import classNames from 'classnames';
import { Button, Container, Typography } from '@/shared/ui';
import { paths } from '@/shared/consts/consts';
import { AboutFund } from '../../model/types';

interface HomeAboutFundProps {
  aboutFund: AboutFund[];
}

export const HomeAboutFund = ({ aboutFund }: HomeAboutFundProps) => {
  return (
    <section className={styles['about-fund']}>
      <Container className={styles['about-fund__container']}>
        <div className={styles['about-fund__items']}>
          {
            aboutFund.map(item => (
              <div key={item.id} className={classNames(styles['about-fund__item'], styles[`about-fund__item--${item.id}`])}>
                <div className={styles['about-fund__item-info']}>
                  <Typography color='brown' variant='h3' weight='bold' className={styles['about-fund__item-title']}>
                    {item.title}
                  </Typography>
                  <Typography color='gray-950' variant='h5' weight='regular' className={styles['about-fund__item-text']}>
                    {item.description}
                  </Typography>
                </div>
                {
                  item.images.length > 1 ? (
                    <div className={styles['about-fund__img-wrapper']}>
                      {
                        item.images.map((item, index) => (
                          <div className={classNames(styles['about-fund__img'], styles[`about-fund__img--${String(index)}`])} key={index}>
                            <img src={item} alt='img' />
                          </div>
                        ))
                      }
                    </div>
                  ) : (
                    <div className={styles['about-fund__img']}>
                      <img src={item.images[0]} alt='img' />
                    </div>
                  )
                }
              </div>
            ))
          }
        </div>
        <Button type='details' to={paths.about} className={styles['about-fund__button']} />
      </Container>
    </section>
  );
};
