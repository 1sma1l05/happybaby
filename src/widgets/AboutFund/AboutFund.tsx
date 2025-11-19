import styles from './AboutFund.module.scss';
import { FC } from 'react';
import classNames from 'classnames';
import { useNavigate } from 'react-router-dom';
import { Button, Container, Image, Typography } from '@/shared/ui';
import AboutFundImgFirst from '@/shared/assets/images/about-fund__img-first.jpg';
import AboutFundImgSecond from '@/shared/assets/images/about-fund__img-second.jpg';
import AboutFundImgThird from '@/shared/assets/images/about-fund__img-third.jpg';
import AboutFundImgFourth from '@/shared/assets/images/about-fund__img-fourth.jpg';

export const AboutFund: FC = () => {
  const navigate = useNavigate();

  return (
    <section className={styles['about-fund']}>
      <Container className={styles['about-fund__container']}>
        <div className={styles['about-fund__items']}>
          <div className={styles['about-fund__item']}>
            <div className={styles['about-fund__item-info']}>
              <Typography
                variant='h3'
                className={styles['about-fund__item-title']}
              >
                О фонде
              </Typography>
              <Typography
                variant='bodyText1'
                className={styles['about-fund__item-text']}
              >
                Общественный благотворительный фонд «Радость ребенка» (далее -
                Фонд) образован при поддержке родителей, воспитывающих детей с
                диагнозом ДЦП (детский церебральный паралич) 25 января 2019 года
                и официально зарегистрирован в органах юстиции Кыргызской
                Республики 19 февраля 2019 года (Регистрационный Nº
                180989-3308-ОФ Свидетельства о государственной регистрации
                юридического лица). Учредителем Фонда является Асанбаев Руслан
                Табалдыевич.
              </Typography>
            </div>
            <div className={styles['about-fund__img']}>
              <Image src={AboutFundImgFirst} alt='img' />
            </div>
          </div>
          <div
            className={classNames(
              styles['about-fund__item'],
              styles['about-fund__item--mission-fund'],
            )}
          >
            <div className={styles['about-fund__item-info']}>
              <Typography
                variant='h3'
                className={styles['about-fund__item-title']}
              >
                Миссия фонда
              </Typography>
              <Typography
                variant='bodyText1'
                className={styles['about-fund__item-text']}
              >
                Основной целью создания Фонда является улучшение условий жизни
                уязвимым слоям населения, в том числе лиц с ограниченными
                возможностями здоровья (-ОВ3). объединяем усилия общества,
                благотворителей и волонтёров, чтобы каждый ребёнок имел
                возможность для развития, обучения и счастливой жизни.
              </Typography>
            </div>
            <div className={styles['about-fund__img']}>
              <Image src={AboutFundImgSecond} alt='img' />
            </div>
          </div>
          <div
            className={classNames(
              styles['about-fund__item'],
              styles['about-fund__item--our-task'],
            )}
          >
            <div className={styles['about-fund__item-info']}>
              <Typography
                variant='h3'
                className={styles['about-fund__item-title']}
              >
                Наша задача
              </Typography>
              <Typography
                variant='bodyText1'
                className={styles['about-fund__item-text']}
              >
                Основной задачей Фонда является привлечение общественности к
                проблемам детей-инвалидов, инвалидов с детства, малоимущих семей
                имеющих детей с ОВ3, оказание помощи и поддержки неполным семьям
                и семьям, имеющим детей с ОВ3, которые в реальных условиях жизни
                пытаются обеспечить более или менее хороший уход и лечение своим
                особенным детям. <br /> Учитывая свое местонахождение
                (Кыргызская Республика, Чуйская область, Ыссык-Атинский район,
                город Кант, ул. Восточная дом 18А), Фонд в основном работает с
                семьями по Иссык-Атинскому району. В настоящее время, по
                Иссык-Атинскому району зарегистрированы 731 семей с детьми ОВЗ и
                по предоставленным заявлениям в нашем Фонде зарегистрированы 120
                семей с детьми ОВ3.
              </Typography>
            </div>
            <div className={styles['about-fund__img-wrapper']}>
              <div
                className={classNames(
                  styles['about-fund__img'],
                  styles['about-fund__img--third'],
                )}
              >
                <Image src={AboutFundImgThird} alt='img' />
              </div>
              <div
                className={classNames(
                  styles['about-fund__img'],
                  styles['about-fund__img--fourth'],
                )}
              >
                <Image src={AboutFundImgFourth} alt='img' />
              </div>
            </div>
          </div>
        </div>
        <Button
          type='details'
          className={styles['about-fund__button']}
          onClick={() => navigate('/')}
        />
      </Container>
    </section>
  );
};
