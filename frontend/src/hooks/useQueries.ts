import { useQuery } from '@tanstack/react-query';
import { useActor } from './useActor';
import type { PortfolioData, Project, Skill } from '../backend';

export function usePortfolioData() {
  const { actor, isFetching } = useActor();

  return useQuery<PortfolioData>({
    queryKey: ['portfolioData'],
    queryFn: async () => {
      if (!actor) throw new Error('Actor not initialized');
      return actor.getPortfolioData();
    },
    enabled: !!actor && !isFetching,
  });
}

export function useSkills() {
  const { actor, isFetching } = useActor();

  return useQuery<Skill[]>({
    queryKey: ['skills'],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getSkills();
    },
    enabled: !!actor && !isFetching,
  });
}

export function useProjects() {
  const { actor, isFetching } = useActor();

  return useQuery<Project[]>({
    queryKey: ['projects'],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getProjects();
    },
    enabled: !!actor && !isFetching,
  });
}
