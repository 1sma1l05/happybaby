import styles from './HeroItems.module.scss';
import { HeroItem } from './HeroItem';
import { useHero } from '../../model';

export const HeroItems = () => {
  const { heroItems } = useHero();

  return (
    <div className={styles['hero__items']}>
      {heroItems.map((item, index) => (
        <HeroItem key={index} heroItem={item} index={index} heroItemsLength={heroItems.length} />
      ))}
    </div>
  );
};
