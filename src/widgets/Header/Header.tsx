import styles from './Header.module.scss';
import { FC } from 'react';
// import logo1 from 'shared/assets/image/logo1.png';
// import logo2 from 'shared/assets/image/logo2.png';

export const Header: FC = () => {
  return (
    <header className={styles.wrapper}>
      <div className={styles.container}>
        <div className={styles.mainBlock}>
          <div className={styles.logo}>
            {/* <img src={logo1} alt='logo1' className={styles.logoOne} /> */}
            {/* <img src={logo2} alt='logo2' className={styles.logoTwo} /> */}
          </div>

          <div className={styles.navBlock}>
            <nav className={styles.nav}>
              <a href='#'>О фонде</a>
              <a href='#'>Проекты</a>
              <a href='#'>Новости</a>
              <a href='#'>Отчеты</a>
              <a href='#'>Галерея</a>
            </nav>

            <select className={styles.langSelect}>
              <option>Ru</option>
              <option>En</option>
            </select>
          </div>
        </div>

        <button className={styles.btn}>Пожертвовать</button>
      </div>
    </header>
  );
};
