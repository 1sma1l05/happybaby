import { HeroData } from '@/shared/types';
import heroBackground from '@/shared/assets/images/hero-background.jpg';
import { ProjectsHeroBlockType } from './types';

export const fakeDataProjectsHero: HeroData = {
  id: 3,
  media_item: heroBackground,
  title: 'Lorem ipsum dolor sit amet consectetur.',
  subtitle:
    'Lorem ipsum dolor sit amet consectetur. Faucibus venenatis ut sit tincidunt. Tincidunt volutpat nec sociis odio commodo risus nisl arcu faucibus. Vestibulum id duis nunc non magna mi. Suspendisse nisl vel lectus platea nisl Lorem ipsum dolor sit amet consectetur. Faucibus venenatis ut sit tincidunt. .',
};

export const fakeDataProjectsHeroBlock: ProjectsHeroBlockType = {
  image: 'https://cameralabs.org/media/k2/items/cache/4be89b2817d259a077820bd130b4fa62_L.jpg',
  text: 'Lorem ipsum dolor sit amet consectetur. Faucibus venenatis ut sit tincidunt. Tincidunt volutpat nec sociis odio commodo risus nisl arcu faucibus. Vestibulum id duis nunc non magna mi. Suspendisse nisl vel lectus platea nisl Lorem ipsum dolor sit amet consectetur. Faucibus venenatis ut sit tincidunt. .',
};
