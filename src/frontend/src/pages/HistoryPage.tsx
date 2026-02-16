import { useState } from 'react';
import { useGetWorkoutHistory } from '../hooks/useQueries';
import HistoryList from '../components/history/HistoryList';
import SessionDetail from '../components/history/SessionDetail';
import { Skeleton } from '../components/ui/skeleton';
import type { WorkoutSession } from '../backend';

export default function HistoryPage() {
  const { data: history, isLoading, error } = useGetWorkoutHistory();
  const [selectedSession, setSelectedSession] = useState<WorkoutSession | null>(null);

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
          Error loading history: {error.message}
        </div>
      </main>
    );
  }

  return (
    <main className="container mx-auto px-4 py-8 space-y-8">
      <div>
        <h1 className="text-4xl font-bold text-stone-900 dark:text-stone-50 mb-2">History</h1>
        <p className="text-stone-600 dark:text-stone-300">Review your past workouts</p>
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <HistoryList
          sessions={history || []}
          selectedSession={selectedSession}
          onSelect={setSelectedSession}
        />
        <SessionDetail
          session={selectedSession}
          onClose={() => setSelectedSession(null)}
        />
      </div>
    </main>
  );
}
