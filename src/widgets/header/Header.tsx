import styles from './Header.module.scss';
import { FC } from 'react';
import { Button } from '@/shared/ui';
import { MainLogo } from '@/shared/assets';

interface HeaderProps {
  toggleModal?: () => void;
}

export const Header: FC<HeaderProps> = ({ toggleModal }) => {
  return (
    <header className={styles.wrapper}>
      <div className={styles.container}>
        <div className={styles.mainBlock}>
          <MainLogo />
          <div className={styles.navBlock}>
            <nav className={styles.nav}>
              <Button type='nav' to='/'>
                О фонде
              </Button>
              <Button type='nav' to='/'>
                Проекты
              </Button>
              <Button type='nav' to='/'>
                Новости
              </Button>
              <Button type='nav' to='/'>
                Отчёты
              </Button>
              <Button type='nav' to='/'>
                Галерея
              </Button>
            </nav>

            <select className={styles.langSelect}>
              <option>Ru</option>
              <option>En</option>
            </select>
          </div>
        </div>

        <Button type='details' onClick={toggleModal}>
          Пожертвовать
        </Button>
      </div>
    </header>
  );
};
