import { fakeDataProjects } from './fakeData';

export const useProjects = () => {
  const data = fakeDataProjects;
  return {
    projects: data,
  };
};
