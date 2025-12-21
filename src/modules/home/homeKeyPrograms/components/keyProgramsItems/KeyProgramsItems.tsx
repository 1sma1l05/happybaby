import styles from './KeyPrograms.module.scss';
import { KeyProgramsItem } from './KeyProgramsItem';
import { useKeyPrograms } from '../../model';
import { Button } from '@/shared/ui';
import { SliderPrimary } from '@/components';

export const KeyProgramsItems = () => {
  const { keyProgramsItems, isShowAll, isMobile, showMore } = useKeyPrograms();
  return isMobile ? (
    <>
      <div className={styles['key-programs__cards']}>
        {keyProgramsItems.slice(0, isShowAll ? keyProgramsItems.length : 4).map((item) => (
          <KeyProgramsItem key={item.id} keyProgramsItem={item} />
        ))}
      </div>
      <Button type='showMore' onClick={showMore} fullWidth isShowMore={isShowAll} className={styles['key-programs__button']} />
    </>
  ) : (
    <SliderPrimary>
      {keyProgramsItems.map((item) => (
        <KeyProgramsItem key={item.id} keyProgramsItem={item} />
      ))}
    </SliderPrimary>
  );
};
