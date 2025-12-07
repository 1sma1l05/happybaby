import styles from './AboutFund.module.scss';
import { DataT } from './types';
import { FC } from 'react';
import classNames from 'classnames';
import { Button, Container, Image, Typography } from '@/shared/ui';
import AboutFundImgFirst from '@/shared/assets/images/about-fund__img-first.jpg';
import AboutFundImgSecond from '@/shared/assets/images/about-fund__img-second.jpg';
import AboutFundImgThird from '@/shared/assets/images/about-fund__img-third.jpg';
import AboutFundImgFourth from '@/shared/assets/images/about-fund__img-fourth.jpg';

const AboutData: DataT[] = [
  {
    title: 'О фонде',
    text: 'Общественный благотворительный фонд «Радость ребенка» (далее - Фонд) образован при поддержке родителей, воспитывающих детей с диагнозом ДЦП (детский церебральный паралич) 25 января 2019 года и официально зарегистрирован в органах юстиции Кыргызской Республики 19 февраля 2019 года (Регистрационный Nº 180989-3308-ОФ Свидетельства о государственной регистрации юридического лица). Учредителем Фонда является Асанбаев Руслан Табалдыевич.',
    img1: AboutFundImgFirst,
    img2: '',
  },
  {
    title: 'Миссия фонда',
    text: 'Основной целью создания Фонда является улучшение условий жизни уязвимым слоям населения, в том числе лиц с ограниченными возможностями здоровья (далее -ОВ3).Мы объединяем усилия общества, благотворителей и волонтёров, чтобы каждый ребёнок имел возможность для развития, обучения и счастливой жизни.',
    img1: AboutFundImgSecond,
    img2: '',
  },
  {
    title: 'Наша задача',
    text: [
      'Основной задачей Фонда является привлечениеобщественности к проблемам детей-инвалидов, инвалидов с детства, малоимущих семей имеющих детей с ОВ3, оказание помощи и поддержки неполным семьям и семьям, имеющим детей с ОВ3, которые в реальных условиях жизни пытаются обеспечить более или менее хороший уход и лечение своим особенным детям.',
      'Учитывая свое местонахождение (Кыргызская Республика, Чуйская область, Ыссык-Атинский район, город Кант, ул. Восточная дом 18А), Фонд в основном работает с семьями по Иссык-Атинскому району. В настоящее время, по Иссык-Атинскому району зарегистрированы 731 семей с детьми ОВЗ и по предоставленным заявлениям в нашем Фонде зарегистрированы 120 семей с детьми ОВ3.',
    ],
    img1: AboutFundImgThird,
    img2: AboutFundImgFourth,
  },
];

export const AboutFund: FC = () => {
  return (
    <section className={styles['about-fund']}>
      <Container className={styles['about-fund__container']}>
        <div className={styles['about-fund__items']}>
          {AboutData.map((item, idx) => (
            <div
              key={idx}
              className={classNames(
                styles['about-fund__item'],
                idx % 2 === 1 && styles['about-fund__item--reverse'],
              )}
            >
              <div className={styles['about-fund__item-info']}>
                <Typography
                  variant='h3'
                  className={styles['about-fund__item-title']}
                  color='brown'
                >
                  {item.title}
                </Typography>
                <Typography
                  variant='bodyText1'
                  className={styles['about-fund__item-text']}
                  color='gray_950'
                >
                  {item.text instanceof Array
                    ? item.text.map((par, idx) => (
                        <div key={idx}>
                          {par}
                          <br />
                        </div>
                      ))
                    : item.text}
                </Typography>
              </div>
              <div className={item.img2 && styles['about-fund__img-wrapper']}>
                <div
                  className={classNames(
                    styles['about-fund__img'],
                    item.img2 && styles['about-fund__img--third'],
                  )}
                >
                  <Image src={item.img1} alt={item.title} />
                </div>
                {item.img2 && (
                  <div
                    className={classNames(
                      styles['about-fund__img'],
                      styles['about-fund__img--fourth'],
                    )}
                  >
                    <Image src={item.img2} alt={item.title} />
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
        <Button>Подробнее</Button>
      </Container>
    </section>
  );
};
