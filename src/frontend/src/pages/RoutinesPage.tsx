import { useState } from 'react';
import { useListRoutines } from '../hooks/useQueries';
import RoutineList from '../components/routines/RoutineList';
import RoutineEditor from '../components/routines/RoutineEditor';
import CreateRoutineDialog from '../components/routines/CreateRoutineDialog';
import { Skeleton } from '../components/ui/skeleton';

export default function RoutinesPage() {
  const { data: routines, isLoading, error } = useListRoutines();
  const [selectedRoutineId, setSelectedRoutineId] = useState<string | null>(null);

  if (isLoading) {
    return (
      <main className="container mx-auto px-4 py-8 space-y-8">
        <Skeleton className="h-12 w-64" />
        <div className="grid gap-6 lg:grid-cols-2">
          <Skeleton className="h-96" />
          <Skeleton className="h-96" />
        </div>
      </main>
    );
  }

  if (error) {
    return (
      <main className="container mx-auto px-4 py-8">
        <div className="text-center text-destructive">
          Error loading routines: {error.message}
        </div>
      </main>
    );
  }

  return (
    <main className="container mx-auto px-4 py-8 space-y-8">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-4xl font-bold text-stone-900 dark:text-stone-50 mb-2">Routines</h1>
          <p className="text-stone-600 dark:text-stone-300">Create and manage your workout routines</p>
        </div>
        <CreateRoutineDialog />
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <RoutineList
          routines={routines || []}
          selectedId={selectedRoutineId}
          onSelect={setSelectedRoutineId}
        />
        <RoutineEditor
          routineId={selectedRoutineId}
          onClose={() => setSelectedRoutineId(null)}
        />
      </div>
    </main>
  );
}
