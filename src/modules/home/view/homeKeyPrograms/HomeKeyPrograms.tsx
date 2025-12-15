import styles from './HomeKeyPrograms.module.scss';
import { SliderPrimary } from '../../../../shared/ui/sliderPrimary/SliderPrimary';
import { Button, Container, Typography } from '@/shared/ui';
import { SliderCardPrimary } from '@/shared/ui';
import { breakpoints, useMediaQuery } from '@/shared/lib';
import { useState } from 'react';
import { KeyProgram } from '../../model/types';

interface HomeKeyProgramsProps {
  keyPrograms: KeyProgram[];
}

export const HomeKeyPrograms = ({ keyPrograms }: HomeKeyProgramsProps) => {
  const isMobile = useMediaQuery(breakpoints.mobile);
  const [isShowAll, setIsShowAll] = useState(false);

  const showMore = () => {
    setIsShowAll(!isShowAll)
  }

  return (
    <section className={styles['key-programs']}>
      <Container>
        <Typography color='brown' variant='h2' weight='bold' align='center' className={styles['key-programs__title']}>
          Ключевые программы
        </Typography>
        {
          isMobile ? <>
            <div className={styles['key-programs__cards']}>
              {keyPrograms.slice(0, isShowAll ? keyPrograms.length : 4).map(item => <SliderCardPrimary key={item.id} {...item} />)}
            </div>
            <Button type='showMore' onClick={showMore} fullWidth isShowMore={isShowAll} className={styles['key-programs__button']} />
          </>
            :
            <SliderPrimary>
              {keyPrograms.map(item => <SliderCardPrimary key={item.id} {...item} />)}
            </SliderPrimary>
        }
      </Container>
    </section>
  );
};
