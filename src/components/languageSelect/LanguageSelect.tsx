import styles from './LanguageSelect.module.scss';
import { useLanguageSelect } from './model';
import classNames from 'classnames';
import { IconArrow } from '@/shared/assets';
import { Typography } from '@/shared/ui';
import { LANGUAGES } from '@/shared/config/languages';

export const LanguageSelect = () => {
  const { changeLang, isOpen, lang, toggle } = useLanguageSelect();
  return (
    <div className={styles['header__select-wrapper']}>
      <div className={styles['header__select']} onClick={toggle}>
        <Typography color='white-100' variant='h5' weight='bold'>
          {lang === 'ru' ? 'Ru' : 'En'}
        </Typography>
        <IconArrow
          direction='down'
          className={classNames(styles['header__arrow'], isOpen && styles['header__arrow--open'])}
        />
      </div>

      <div className={classNames(styles['header__dropdown'], isOpen && styles.open)}>
        {LANGUAGES.filter((item) => item !== lang).map((lang) => (
          <div onClick={() => changeLang(lang)}>{lang}</div>
        ))}
      </div>
    </div>
  );
};
