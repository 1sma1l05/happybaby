import { Container, Typography } from '@/shared/ui';
import styles from './ProjectDetailsFundraising.module.scss';
import { useMediaQuery } from '@/shared/lib';
import { breakpoints } from '@/shared/lib/media/breakpoints';
import { SliderSecondary } from '../../../../shared/ui/sliderSecondary';
import { SliderCardTertiary } from '@/entities';

export const ProjectDetailsFundraising = () => {
    const isTablet = useMediaQuery(breakpoints.tablet);

    const title = (
        <Typography
            variant="h2"
            weight="semibold"
            className={styles['project-details-fundraising__title']}
        >
            Будущее ребенка в наших руках
        </Typography>
    );
    return (
        <section className={styles['project-details-fundraising']}>
            <Container className={styles['project-details-fundraising__container']}>
                {isTablet && title}
                <div className={styles['project-details-fundraising__content']}>
                    <div className={styles['project-details-fundraising__info']}>
                        {!isTablet && title}
                        <div className={styles['project-details-fundraising__items']}>
                            <div className={styles['project-details-fundraising__item']}>
                                <Typography variant='h3' weight='semibold' className={styles['project-details-fundraising__item-title']}>Цели</Typography>
                                <Typography variant='h5' weight='regular' className={styles['project-details-fundraising__item-text']}>
                                    Фонд «Радость ребёнка» открыл сбор средств для мальчика из Бишкека — Иванова Артёма, которому необходима срочная операция на сердце. Наша цель — собрать всю необходимую сумму для проведения хирургического вмешательства и последующей реабилитации ребёнка.
                                </Typography>
                            </div>
                            <div className={styles['project-details-fundraising__item']}>
                                <Typography variant='h3' weight='semibold' className={styles['project-details-fundraising__item-title']}>
                                    Целевая аудитория
                                </Typography>
                                <Typography variant='h5' weight='regular' className={styles['project-details-fundraising__item-text']}>
                                    Частные лица, компании, меценаты и все неравнодушные, готовые поддержать детей с тяжёлыми заболеваниями и помочь их семьям.
                                </Typography>
                            </div>
                            <div className={styles['project-details-fundraising__item']}>
                                <Typography variant='h3' weight='semibold' className={styles['project-details-fundraising__item-title']}>
                                    Дата
                                </Typography>
                                <Typography variant='h5' weight='regular' className={styles['project-details-fundraising__item-text']}>
                                    12.09.25.
                                </Typography>
                            </div>
                            <div className={styles['project-details-fundraising__item']}>
                                <Typography variant='h3' weight='semibold' className={styles['project-details-fundraising__item-title']}>
                                    Статус проекта
                                </Typography>
                                <Typography variant='h5' weight='regular' className={styles['project-details-fundraising__item-text']}
                                    style={{ color: '#FF9500' }}
                                >
                                    В работе
                                </Typography>
                            </div>
                        </div>
                    </div>
                    <div className={styles['project-details-fundraising__image']}>
                        <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTpMIuVYVHVhniV27S9PTPrnrxd0O1fxRL60w&s" alt="image" />
                    </div>
                </div>
            </Container>
        </section>
    );
};

