import AboutFundImgFirst from '@/shared/assets/images/about-fund__img-first.jpg';
import AboutFundImgSecond from '@/shared/assets/images/about-fund__img-second.jpg';
import AboutFundImgThird from '@/shared/assets/images/about-fund__img-third.jpg';
import AboutFundImgFourth from '@/shared/assets/images/about-fund__img-fourth.jpg';
import { AboutFund, FAQ, KeyProgram, Partner } from "./types";

// AboutFund
export const fakeDataAboutFund: AboutFund[] = [
    {
        id: 0,
        title: 'О фонде',
        description: 'Общественный благотворительный фонд «Радость ребенка» (далее -Фонд) образован при поддержке родителей, воспитывающих детей сдиагнозом ДЦП (детский церебральный паралич) 25 января 2019 годаи официально зарегистрирован в органах юстиции КыргызскойРеспублики 19 февраля 2019 года (Регистрационный Nº180989-3308-ОФ Свидетельства о государственной регистрацииюридического лица). Учредителем Фонда является Асанбаев РусланТабалдыевич.',
        images: [AboutFundImgFirst]
    },
    {
        id: 1,
        title: 'Миссия фонда',
        description: 'Основной целью создания Фонда является улучшение условий жизниуязвимым слоям населения, в том числе лиц с ограниченнымивозможностями здоровья (-ОВ3). объединяем усилия общества,благотворителей и волонтёров, чтобы каждый ребёнок имелвозможность для развития, обучения и счастливой жизни.',
        images: [AboutFundImgSecond]
    },
    {
        id: 2,
        title: 'Наша задача',
        description: 'Основной задачей Фонда является привлечение общественности кпроблемам детей-инвалидов, инвалидов с детства, малоимущих семейимеющих детей с ОВ3, оказание помощи и поддержки неполным семьями семьям, имеющим детей с ОВ3, которые в реальных условиях жизнипытаются обеспечить более или менее хороший уход и лечение своимособенным детям. <br /> Учитывая свое местонахождение(Кыргызская Республика, Чуйская область, Ыссык-Атинский район,город Кант, ул. Восточная дом 18А), Фонд в основном работает ссемьями по Иссык-Атинскому району. В настоящее время, поИссык-Атинскому району зарегистрированы 731 семей с детьми ОВЗ ипо предоставленным заявлениям в нашем Фонде зарегистрированы 120семей с детьми ОВ3.',
        images: [AboutFundImgThird, AboutFundImgFourth]
    }
]

// KeyPrograms
export const fakeDataKeyPrograms: KeyProgram[] = [
    {
        id: 0,
        title: 'Семейная поддержка и гуманитарная помощь',
        image: 'data:image/jpeg;base64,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'
    },
    {
        id: 1,
        title: 'Семейная поддержка и гуманитарная помощь',
        image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSfy4iWJmFTxIGeM1KPog05GqbgdPwqvRvzsw&s',
    },
    {
        id: 2,
        title: 'Будущее - Реабилитационный центр на Иссык - Куле',
        image: 'https://image.mel.fm/i/a/acRqXCi73z/1210.jpg',
    },
    {
        id: 3,
        title: 'Семейная поддержка и гуманитарная помощь',
        image: 'https://www.cbssev.ru/images/big3146.jpg',
    },
    {
        id: 4,
        title: 'Семейная поддержка и гуманитарная помощь',
        image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTlq2tsu0uBtgyF92fiyMNEl6t0FPzfFejNcg&s',
    },
]

// Partners
export const fakeDataPartners: Partner[] = [
    {
        id: 0,
        title: 'Friends of Hope FHI',
        logo: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRA9LHRF-ALPnqFyZ95LChRwnxah_aIZa5WFw&s',
    },
    {
        id: 1,
        title: 'Чуйская областная администрация',
        logo: 'https://lh5.googleusercontent.com/FXUvmb1Ph0hZdiaNWOYHj5J_y54pj9d-5sjm247jxdmZ74EJ8PeJTCztyzxNyaqbzLxNPjn68JIqjfYPXisYAFKYZt-n0drUr79JjXv71Ugd-j6H_5IIdMbCIWP6NcRYBazVZEMV',
    },
    {
        id: 2,
        title: 'Мэрия г. Кант',
        logo: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTGjV2QlSv6YeEnHDaxCLwmyfj4-KRFt_8asg&s',
    },
    {
        id: 3,
        title: 'Ысык-Атинская районная администрация',
        logo: 'https://static.tildacdn.com/tild3831-3766-4432-b034-643862663863/scale_1200_5.jpeg',
    },
    {
        id: 4,
        title: 'Friends of Hope FHI',
        logo: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQIc9OS9v7heyKbTw6uvxZ3Q3dYKUwet1140Q&s',
    },
]

// FAQ
export const fakeDataFaq: FAQ[] = [
    {
        id: 0,
        question: ' Flimsy dragons wobble under neon skies, while toasted clocks sing jellyfish lullabies tonight.',
        answer: 'Lorem ipsum dolor sit amet, consectetur adipisicing elit. Ipsum, optio.',
    },
    {
        id: 1,
        question: ' Flimsy dragons wobble under neon skies, while toasted clocks sing jellyfish lullabies tonight.',
        answer: 'Lorem ipsum dolor sit amet, consectetur adipisicing elit. Ipsum, optio.',
    },
    {
        id: 2,
        question: ' Flimsy dragons wobble under neon skies, while toasted clocks sing jellyfish lullabies tonight.',
        answer: 'Lorem ipsum dolor sit amet, consectetur adipisicing elit. Ipsum, optio.',
    },
    {
        id: 3,
        question: ' Flimsy dragons wobble under neon skies, while toasted clocks sing jellyfish lullabies tonight.',
        answer: 'Lorem ipsum dolor sit amet, consectetur adipisicing elit. Ipsum, optio.',
    },
    {
        id: 4,
        question: ' Flimsy dragons wobble under neon skies, while toasted clocks sing jellyfish lullabies tonight.',
        answer: 'Lorem ipsum dolor sit amet, consectetur adipisicing elit. Ipsum, optio.',
    },
    {
        id: 5,
        question: ' Flimsy dragons wobble under neon skies, while toasted clocks sing jellyfish lullabies tonight.',
        answer: 'Lorem ipsum dolor sit amet, consectetur adipisicing elit. Ipsum, optio.',
    },
    {
        id: 6,
        question: ' Flimsy dragons wobble under neon skies, while toasted clocks sing jellyfish lullabies tonight.',
        answer: 'Lorem ipsum dolor sit amet, consectetur adipisicing elit. Ipsum, optio.',
    },
    {
        id: 7,
        question: ' Flimsy dragons wobble under neon skies, while toasted clocks sing jellyfish lullabies tonight.',
        answer: 'Lorem ipsum dolor sit amet, consectetur adipisicing elit. Ipsum, optio.',
    },
]