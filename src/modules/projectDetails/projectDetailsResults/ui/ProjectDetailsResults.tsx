import { useTranslation } from 'react-i18next';
import styles from './ProjectDetailsResults.module.scss';
import { Container, Typography } from '@/shared/ui';

export const ProjectDetailsResults = () => {
  const { t } = useTranslation();
  return (
    <section className={styles['project-details-results']}>
      <Container>
        <Typography color='brown' variant='h4' weight='semibold' align='left'>
          {t('projectDetails.results')}
        </Typography>
        <div className={styles['project-details-results__texts']}>
          <Typography color='gray-950' variant='h5' weight='regular'>
            Артём — семилетний мальчик из Бишкека, с раннего возраста живущий с диагнозом врождённый порок сердца. Несмотря на болезнь, он очень любознательный, любит рисовать,
            играть с друзьями и мечтает, как все дети, бегать и кататься на велосипеде.
          </Typography>
          <Typography color='gray-950' variant='h5' weight='regular'>
            Семья Артёма не в силах самостоятельно покрыть расходы на операцию и лечение. Ориентировочная стоимость включает хирургическое вмешательство, лекарства, пребывание в
            специализированной клинике и курс восстановительной терапии.
          </Typography>
          <Typography color='gray-950' variant='h5' weight='regular'>
            Фонд «Радость ребёнка» уже привлёк первые средства и сообщает, что благодаря нашим донорам удалось собрать 20% от необходимой суммы. Эти деньги направлены на первичные
            обследования, диагностику и подготовку к операции. Родители Артёма выражают глубокую благодарность всем, кто откликнулся.
          </Typography>
          <Typography color='gray-950' variant='h5' weight='regular'>
            Мы продолжаем сбор и уверены, что совместными усилиями сможем обеспечить ребёнку полноценное и счастливое будущее. Каждый вклад — это шаг к тому, чтобы подарить Артёму
            возможность расти и развиваться без ограничений, связанных с болезнью.
          </Typography>
        </div>
      </Container>
    </section>
  );
};
