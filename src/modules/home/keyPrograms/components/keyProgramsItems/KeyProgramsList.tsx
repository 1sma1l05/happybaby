import styles from './KeyPrograms.module.scss';
import { useKeyPrograms } from '../../model';
import { Button, Carusel } from '@/shared/ui';
import { KeyProgramsItem } from './KeyProgramsItem';
import { useState } from 'react';

export const KeyProgramsList = () => {
  const { keyProgramsList, isMobile, isTablet } = useKeyPrograms();
  const [visibleCount, setVisibleCount] = useState(3);

  const showAll = () => {
    setVisibleCount(keyProgramsList.length)
  }

  return isMobile ? (
    <>
      <div className={styles['key-programs-list']}>
        {keyProgramsList.slice(0, visibleCount).map((item) => (
          <KeyProgramsItem key={item.id} keyProgramsItem={item} />
        ))}
      </div>
      {keyProgramsList.length > visibleCount && <Button type='showMore' onClick={showAll} fullWidth className={styles['key-programs-list__button']} />}
    </>
  ) : (
    <Carusel slidesToShow={isTablet ? 2 : 3}>
      {keyProgramsList.map(item => (
        <KeyProgramsItem key={item.id} keyProgramsItem={item} />
      ))}
    </Carusel>
  );
};
