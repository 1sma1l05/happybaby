import styles from './KeyPrograms.module.scss';
import { KeyProgramsItem } from './KeyProgramsItem';
import { useKeyPrograms } from '../../model';
import { useState } from 'react';
import { Button, Carusel } from '@/shared/ui';

export const KeyProgramsList = () => {
  const { keyProgramsList, isMobile, isTablet } = useKeyPrograms();
  const list = Array.isArray(keyProgramsList) ? keyProgramsList : [];
  const [visibleCount, setVisibleCount] = useState(3);

  const showAll = () => {
    setVisibleCount(list.length);
  };

  return isMobile ? (
    <>
      <div className={styles['key-programs-list']}>
        {list.slice(0, visibleCount).map((item) => (
          <KeyProgramsItem key={item.id} keyProgramsItem={item} />
        ))}
      </div>
      {list.length > visibleCount && (
        <Button
          type='showMore'
          onClick={showAll}
          fullWidth
          className={styles['key-programs-list__button']}
        />
      )}
    </>
  ) : (
    <Carusel slidesToShow={isTablet ? 2 : 3}>
      {list.map((item) => (
        <KeyProgramsItem key={item.id} keyProgramsItem={item} />
      ))}
    </Carusel>
  );
};
