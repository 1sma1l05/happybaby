import styles from './OurStory.module.scss';
import { OurStoryItem } from './OurStoryItem';
import { useOurStory } from '../../model';

export const OurStoryItems = () => {
  const { ourStoryItems } = useOurStory();
  return (
    <div className={styles['our-story__items']}>
      {ourStoryItems.map((item) => (
        <OurStoryItem key={item.id} {...item} />
      ))}
    </div>
  );
};
