import { Project } from '@/shared/types';
import { CardPrimary } from '@/shared/ui';

interface ProjectsCardProps {
  projectsCard: Project;
}

export const ProjectsCard = ({ projectsCard }: ProjectsCardProps) => {
  return <CardPrimary {...projectsCard} />;
};
