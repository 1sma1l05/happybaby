import styles from './HeroItems.module.scss';
import { HeroItem } from './HeroItem';
import { useHero } from '../../model';

export const HeroItems = () => {
  const { heroItems } = useHero();
  return (
    <div className={styles.hero__items}>
      {heroItems.map((item, idx) => (
        <HeroItem key={idx} heroItem={item} idx={idx} heroItemsLength={heroItems.length} />
      ))}
    </div>
  );
};
