import styles from './AboutFund.module.scss';
import { FC } from 'react';
import classNames from 'classnames';
import { useNavigate } from 'react-router-dom';
import { Button, Container, Typography } from '@/shared/ui';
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
                weight='bold'
                lineHeight='lh120'
                className={styles['about-fund__item-title']}
              >
                О фонде
              </Typography>
              <Typography
                variant='bodyText1'
                weight='regular'
                lineHeight='lh160'
                className={styles['about-fund__item-text']}
              >
                Общественный благотворительный фонд «Радость ребенка» (далее
                -Фонд) образован при поддержке родителей, воспитывающих детей
                сдиагнозом ДЦП (детский церебральный паралич) 25 января 2019
                годаи официально зарегистрирован в органах юстиции
                КыргызскойРеспублики 19 февраля 2019 года (Регистрационный
                Nº180989-3308-ОФ Свидетельства о государственной
                регистрацииюридического лица). Учредителем Фонда является
                Асанбаев РусланТабалдыевич.
              </Typography>
            </div>
            <div className={styles['about-fund__img']}>
              <img src={AboutFundImgFirst} alt='img' />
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
                weight='bold'
                lineHeight='lh120'
                className={styles['about-fund__item-title']}
              >
                Миссия фонда
              </Typography>
              <Typography
                variant='bodyText1'
                weight='regular'
                lineHeight='lh160'
                className={styles['about-fund__item-text']}
              >
                Основной целью создания Фонда является улучшение условий
                жизниуязвимым слоям населения, в том числе лиц с
                ограниченнымивозможностями здоровья (-ОВ3). объединяем усилия
                общества,благотворителей и волонтёров, чтобы каждый ребёнок
                имелвозможность для развития, обучения и счастливой жизни.
              </Typography>
            </div>
            <div className={styles['about-fund__img']}>
              <img src={AboutFundImgSecond} alt='img' />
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
                weight='bold'
                lineHeight='lh120'
                className={styles['about-fund__item-title']}
              >
                Наша задача
              </Typography>
              <Typography
                variant='bodyText1'
                weight='regular'
                lineHeight='lh160'
                className={styles['about-fund__item-text']}
              >
                Основной задачей Фонда является привлечение общественности
                кпроблемам детей-инвалидов, инвалидов с детства, малоимущих
                семейимеющих детей с ОВ3, оказание помощи и поддержки неполным
                семьями семьям, имеющим детей с ОВ3, которые в реальных условиях
                жизнипытаются обеспечить более или менее хороший уход и лечение
                своимособенным детям. <br /> Учитывая свое
                местонахождение(Кыргызская Республика, Чуйская область,
                Ыссык-Атинский район,город Кант, ул. Восточная дом 18А), Фонд в
                основном работает ссемьями по Иссык-Атинскому району. В
                настоящее время, поИссык-Атинскому району зарегистрированы 731
                семей с детьми ОВЗ ипо предоставленным заявлениям в нашем Фонде
                зарегистрированы 120семей с детьми ОВ3.
              </Typography>
            </div>
            <div className={styles['about-fund__img-wrapper']}>
              <div
                className={classNames(
                  styles['about-fund__img'],
                  styles['about-fund__img--third'],
                )}
              >
                <img src={AboutFundImgThird} alt='img' />
              </div>
              <div
                className={classNames(
                  styles['about-fund__img'],
                  styles['about-fund__img--fourth'],
                )}
              >
                <img src={AboutFundImgFourth} alt='img' />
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
