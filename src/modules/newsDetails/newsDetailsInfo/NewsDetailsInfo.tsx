import styles from './NewsDetailsInfo.module.scss';
import { Container, Typography } from '@/shared/ui';
import newsDetailsInfoImageFirst from '@/shared/assets/images/news-details-info-image-first.jpg';
import { breakpoints, useMediaQuery } from '@/shared/lib';
import { SliderSecondary } from '@/components';
import { socials } from '@/shared/consts';

export const NewsDetailsInfo = () => {
  const isMobile = useMediaQuery(breakpoints.mobile);
  const isTablet = useMediaQuery(breakpoints.tablet);

  return (
    <section className={styles['news-details-info']}>
      <Container className={styles['news-details-info__container']}>
        <div className={styles['news-details-info__up-block']}>
          <div className={styles['news-details-info__up-block-left']}>
            <Typography color='gray-950' variant='h5' weight='medium' className={styles['news-details-info__up-block-left-item']}>
              28.09.2024
            </Typography>
            <Typography color='gray-950' variant='h5' weight='medium' className={styles['news-details-info__up-block-left-item']}>
              Интервью
            </Typography>
            <Typography color='gray-950' variant='h5' weight='medium' className={styles['news-details-info__up-block-left-item']}>
              Автор : Айжан Айтиева
            </Typography>
            <Typography color='gray-950' variant='h5' weight='medium' className={styles['news-details-info__up-block-left-item']}>
              Поделиться :
            </Typography>
            <div style={{ display: 'flex', gap: 8 }}>
              {socials.map(({ id, Icon }) => (
                <div style={{ width: 40, height: 40, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                  <Icon key={id} />
                </div>
              ))}
            </div>
          </div>
          <div className={styles['news-details-info__up-block-right']}>
            <Typography color='brown' variant='h4' weight='semibold'>
              Lorem ipsum dolor sit amet consectetur. Faucibus venenatis ut sit tincidunt. Tincidunt volutpat nec sociis odio commodo risus nisl arcu faucibus. Vestibulum id duis
              nunc non magna mi. Suspendisse nisl vel lectus platea nisl
            </Typography>
            <Typography color='gray-950' variant='h5' weight='regular' style={{ marginTop: 16 }}>
              Lorem ipsum dolor sit amet consectetur. Ut odio ut risus massa malesuada laoreet risus amet mi. Leo vitae morbi venenatis auctor. Odio sed suscipit enim orci aenean.
              Lacus dictum montes vitae massa dis aliquam tortor turpis. Arcu potenti nulla auctor fames curabitur. Nulla eget bibendum id suspendisse eros phasellus faucibus. Sem
              tempor blandit consequat massa lorem. Purus dui vulputate interdum sollicitudin ipsum tincidunt id. Lorem id arcu semper eu pharetra et. Volutpat at ipsum dictum
              convallis dictum eget. Eu et enim volutpat ornare eu arcu cursus viverra quam.
            </Typography>
            <div style={{ marginTop: isMobile ? 24 : 32, paddingBottom: isMobile ? 8 : 5, borderBottom: '1px soolid #292929' }}>
              <div style={{ height: isMobile ? '48vw' : isTablet ? '48.568vw' : 515 }}>
                <img src={newsDetailsInfoImageFirst} alt='image' style={{ width: '100%', height: '100%' }} />
              </div>
              <Typography color='gray-950' variant='h5' weight='medium' style={{ opacity: '70%', marginTop: isMobile ? 8 : 16 }}>
                Фото: Светлана
              </Typography>
              <Typography color='gray-950' variant='h5' weight='medium' style={{ opacity: '70%', marginTop: isMobile ? 8 : 16 }}>
                Lorem ipsum dolor amet sit
              </Typography>
            </div>
            <Typography color='gray-950' variant='h5' weight='regular' style={{ marginTop: isMobile ? 24 : 32 }}>
              Lorem ipsum dolor sit amet consectetur. Amet malesuada velit nullam faucibus in vitae ultrices sagittis arcu. Amet tincidunt amet egestas nisl mauris imperdiet
              elementum. Etiam penatibus odio volutpat integer turpis leo id amet nec. Adipiscing tellus integer suscipit turpis enim. Euismod arcu sed ipsum nunc vitae tortor in.
              Morbi odio et amet fringilla pulvinar sed sit gravida. Interdum ac vel in et pulvinar massa id magna morbi. Massa aliquam aliquet nulla a sed ut ullamcorper erat.
              Velit neque ipsum adipiscing nisi ornare. Tempus adipiscing id accumsan auctor faucibus nibh. Leo duis eu pulvinar cursus facilisi vitae porttitor sit fames. Lorem
              morbi urna ut iaculis enim non tempor et. Euismod porta mi tincidunt in cursus tempus. Bibendum enim mauris accumsan velit aliquam ac pulvinar vitae.
              <br />
              Quisque suscipit placerat aenean massa nulla elit commodo et. Parturient id adipiscing lorem rhoncus volutpat lacus tincidunt fringilla. Tortor sit consectetur mollis
              cras et malesuada. Nunc tincidunt rhoncus orci tempus. In purus tempus nisi ultrices. Aliquet ut vivamus dictum enim faucibus euismod in nisi. Luctus curabitur est
              viverra lacus consequat diam. Diam nisl eu proin tincidunt eu tempor. Leo aenean fames.
            </Typography>
            <Typography color='gray-950' variant='h5' weight='regular' style={{ marginTop: 16 }}>
              Lorem ipsum dolor sit amet consectetur. Ut odio ut risus massa malesuada laoreet risus amet mi. Leo vitae morbi venenatis auctor. Odio sed suscipit enim orci aenean.
              Lacus dictum montes vitae massa dis aliquam tortor turpis. Arcu potenti nulla auctor fames curabitur. Nulla eget bibendum id suspendisse eros phasellus faucibus. Sem
              tempor blandit consequat massa lorem. Purus dui vulputate interdum sollicitudin ipsum tincidunt id. Lorem id arcu semper eu pharetra et. Volutpat at ipsum dictum
              convallis dictum eget. Eu et enim volutpat ornare eu arcu cursus viverra quam.
            </Typography>
          </div>
          <SliderSecondary slidesToShow={1}>
            <img src={newsDetailsInfoImageFirst} alt='image' />
            <img src={newsDetailsInfoImageFirst} alt='image' />
            <img src={newsDetailsInfoImageFirst} alt='image' />
          </SliderSecondary>
        </div>
      </Container>
    </section>
  );
};
