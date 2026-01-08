import { useSuspenseQuery } from "@tanstack/react-query";
import { getProjectDetails } from "../api";

export const useProjectDetailsHero = (slug: string) => {
  const { data } = useSuspenseQuery({
    queryKey: ['project', slug],
    queryFn: () => getProjectDetails(slug)
  });
  return { projectDetails: data };
};
