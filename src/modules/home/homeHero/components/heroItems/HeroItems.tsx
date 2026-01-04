import styles from './HeroItems.module.scss';
import { HeroItem } from './HeroItem';
import { useHero } from '../../model';

export const HeroItems = () => {
  const { heroItemsData } = useHero();
  return (
    <div className={styles.hero__items}>
      {heroItemsData.map((item, idx) => (
        <HeroItem key={idx} heroItem={item} idx={idx} heroItemsLength={heroItemsData.length} />
      ))}
    </div>
  );
};
