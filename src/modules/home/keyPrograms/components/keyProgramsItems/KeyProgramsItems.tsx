import styles from './KeyPrograms.module.scss';
import { useKeyPrograms } from '../../model';
import { Button, Carusel, SliderCardPrimary } from '@/shared/ui';

export const KeyProgramsItems = () => {
  const { keyPrograms, isShowAll, isMobile, showMore } = useKeyPrograms();

  return isMobile ? (
    <>
      <div className={styles['key-programs__cards']}>
        {keyPrograms.slice(0, isShowAll ? keyPrograms.length : 3).map((item) => (
          <SliderCardPrimary key={item.id} keyProgram={item} />
        ))}
      </div>
      {!isShowAll && <Button type='showMore' onClick={showMore} fullWidth className={styles['key-programs__button']} />}
    </>
  ) : (
    <Carusel slidesToShow={3}>
      {keyPrograms.map((item) => (
        <SliderCardPrimary key={item.id} keyProgram={item} />
      ))}
    </Carusel>
  );
};
