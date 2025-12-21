import { fakeDataOurStory } from './fakeData';

export const useOurStory = () => {
  const data = fakeDataOurStory;
  return {
    ourStoryItems: data,
  };
};
