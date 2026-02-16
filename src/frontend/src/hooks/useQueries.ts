import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { useActor } from './useActor';
import type { Routine, Exercise, WorkoutSession } from '../backend';

export function useListRoutines() {
  const { actor, isFetching } = useActor();

  return useQuery<Routine[]>({
    queryKey: ['routines'],
    queryFn: async () => {
      if (!actor) return [];
      return actor.listRoutines();
    },
    enabled: !!actor && !isFetching,
  });
}

export function useGetRoutine(id: string | null) {
  const { actor, isFetching } = useActor();

  return useQuery<Routine | null>({
    queryKey: ['routine', id],
    queryFn: async () => {
      if (!actor || !id) return null;
      return actor.getRoutine(id);
    },
    enabled: !!actor && !isFetching && !!id,
  });
}

export function useCreateRoutine() {
  const { actor } = useActor();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async ({ id, name, exercises }: { id: string; name: string; exercises: Exercise[] }) => {
      if (!actor) throw new Error('Actor not available');
      return actor.createRoutine(id, name, exercises);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['routines'] });
    },
  });
}

export function useUpdateRoutine() {
  const { actor } = useActor();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async ({ id, name, exercises }: { id: string; name: string; exercises: Exercise[] }) => {
      if (!actor) throw new Error('Actor not available');
      return actor.updateRoutine(id, name, exercises);
    },
    onSuccess: (_, variables) => {
      queryClient.invalidateQueries({ queryKey: ['routines'] });
      queryClient.invalidateQueries({ queryKey: ['routine', variables.id] });
    },
  });
}

export function useDeleteRoutine() {
  const { actor } = useActor();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (id: string) => {
      if (!actor) throw new Error('Actor not available');
      return actor.deleteRoutine(id);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['routines'] });
    },
  });
}

export function useLogWorkoutSession() {
  const { actor } = useActor();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (session: WorkoutSession) => {
      if (!actor) throw new Error('Actor not available');
      return actor.logWorkoutSession(session);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['workoutHistory'] });
    },
  });
}

export function useGetWorkoutHistory() {
  const { actor, isFetching } = useActor();

  return useQuery<WorkoutSession[]>({
    queryKey: ['workoutHistory'],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getWorkoutHistory();
    },
    enabled: !!actor && !isFetching,
  });
}
