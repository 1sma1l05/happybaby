import { useProjectDetailsHero } from '../model/useProjectDetailsHero';
import { Hero } from '@/components';

export const ProjectDetailsHero = () => {
  const { projectDetailsHeroData } = useProjectDetailsHero();
  return <Hero type='primary' heroData={projectDetailsHeroData} />
};
