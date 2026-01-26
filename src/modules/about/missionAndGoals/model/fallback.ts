import { MissionAndGoalsType } from './types';
import missionAndGoalsImageFirst from '@/shared/assets/images/about-mission-and-goals-image-first.jpg';
import missionAndGoalsImageSecond from '@/shared/assets/images/about-mission-and-goals-image-second.jpg';
import missionAndGoalsImageThird from '@/shared/assets/images/about-mission-and-goals-image-third.jpg';
import missionAndGoalsImageFourth from '@/shared/assets/images/about-mission-and-goals-image-fourth.jpg';

export const fallbackMissionAndGoals: MissionAndGoalsType = {
  aboutFund: {
    title_ru: 'О фонде',
    title_en: 'About the Fund',
    description_ru:
      'Общественный благотворительный фонд «Радость ребенка» (далее - Фонд) образован при поддержке родителей, воспитывающих детей с диагнозом ДЦП (детский церебральный паралич) 25 января 2019 года и официально зарегистрирован в органах юстиции Кыргызской Республики 19 февраля 2019 года (Регистрационный Nº 180989-3308-ОФ Свидетельства о государственной регистрации юридического лица). Учредителем Фонда является Асанбаев Руслан Табалдыевич.',
    description_en:
      'The public charitable foundation “Joy of the Child” (hereinafter referred to as the Fund) was established on January 25, 2019 with the support of parents raising children diagnosed with cerebral palsy (CP) and was officially registered with the justice authorities of the Kyrgyz Republic on February 19, 2019 (Registration No. 180989-3308-OF of the Certificate of State Registration of a legal entity). The founder of the Fund is Asanbaev Ruslan Tabaldievich.',
    photos: [
      {
        photo: missionAndGoalsImageFirst,
        order: 1,
      },
    ],
  },
  mission: {
    title_ru: 'Миссия фонда',
    title_en: 'Fund Mission',
    description_ru:
      'Основной целью создания Фонда является улучшение условий жизни уязвимым слоям населения, в том числе лиц с ограниченными возможностями здоровья (далее -ОВ3). Мы объединяем усилия общества, благотворителей и волонтёров, чтобы каждый ребёнок имел возможность для развития, обучения и счастливой жизни.',
    description_en:
      'The main goal of the Fund is to improve the living conditions of vulnerable groups, including people with disabilities (hereinafter referred to as PwDs). We unite the efforts of society, philanthropists, and volunteers so that every child has the opportunity to develop, learn, and live a happy life.',
    photos: [
      {
        photo: missionAndGoalsImageSecond,
        order: 1,
      },
    ],
  },
  goals: {
    title_ru: 'Наша задача',
    title_en: 'Our Goals',
    description_ru:
      'Основной задачей Фонда является привлечение общественности к проблемам детей-инвалидов, инвалидов с детства, малоимущих семей имеющих детей с ОВ3, оказание помощи и поддержки неполным семьям и семьям, имеющим детей с ОВ3, которые в реальных условиях жизни пытаются обеспечить более или менее хороший уход и лечение своим особенным детям. Учитывая свое местонахождение (Кыргызская Республика, Чуйская область, Ыссык-Атинский район, город Кант, ул. Восточная дом 18А), Фонд в основном работает с семьями по Иссык-Атинскому району. В настоящее время, по Иссык-Атинскому району зарегистрированы 731 семей с детьми ОВЗ и по предоставленным заявлениям в нашем Фонде зарегистрированы 120 семей с детьми ОВ3.',
    description_en:
      'The Fund’s primary task is to raise public awareness of the issues faced by children with disabilities, people disabled from childhood, and low-income families with children with disabilities, as well as to provide assistance and support to single-parent families and families with children with disabilities who, in real-life conditions, strive to provide adequate care and treatment for their special children. Considering its location (Kyrgyz Republic, Chuy Region, Issyk-Ata District, Kant city, 18A Vostochnaya Street), the Fund mainly works with families in the Issyk-Ata district. Currently, 731 families with children with disabilities are registered in the Issyk-Ata district, and according to applications received, 120 families with children with disabilities are registered with our Fund.',
    photos: [
      {
        photo: missionAndGoalsImageThird,
        order: 1,
      },
      {
        photo: missionAndGoalsImageFourth,
        order: 2,
      },
    ],
  },
  foundationYear: '',
};
