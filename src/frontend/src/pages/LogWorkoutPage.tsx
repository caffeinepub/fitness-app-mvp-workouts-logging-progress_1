import { useState } from 'react';
import { useListRoutines } from '../hooks/useQueries';
import RoutinePicker from '../components/logging/RoutinePicker';
import WorkoutLoggerForm from '../components/logging/WorkoutLoggerForm';
import { Skeleton } from '../components/ui/skeleton';
import type { Routine } from '../backend';

export default function LogWorkoutPage() {
  const { data: routines, isLoading, error } = useListRoutines();
  const [selectedRoutine, setSelectedRoutine] = useState<Routine | null>(null);

  if (isLoading) {
    return (
      <main className="container mx-auto px-4 py-8 space-y-8">
        <Skeleton className="h-12 w-64" />
        <Skeleton className="h-96" />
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
      <div>
        <h1 className="text-4xl font-bold text-stone-900 dark:text-stone-50 mb-2">Log Workout</h1>
        <p className="text-stone-600 dark:text-stone-300">Record your training session</p>
      </div>

      {!selectedRoutine ? (
        <RoutinePicker
          routines={routines || []}
          onSelect={setSelectedRoutine}
        />
      ) : (
        <WorkoutLoggerForm
          routine={selectedRoutine}
          onCancel={() => setSelectedRoutine(null)}
        />
      )}
    </main>
  );
}
