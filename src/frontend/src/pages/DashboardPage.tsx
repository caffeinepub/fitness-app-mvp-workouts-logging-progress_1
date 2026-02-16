import { useGetWorkoutHistory } from '../hooks/useQueries';
import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/card';
import { Skeleton } from '../components/ui/skeleton';
import { Calendar, TrendingUp, Dumbbell, Clock } from 'lucide-react';
import { Badge } from '../components/ui/badge';

export default function DashboardPage() {
  const { data: history, isLoading, error } = useGetWorkoutHistory();

  if (isLoading) {
    return (
      <main className="container mx-auto px-4 py-8 space-y-8">
        <Skeleton className="h-12 w-64" />
        <div className="grid gap-6 md:grid-cols-3">
          <Skeleton className="h-32" />
          <Skeleton className="h-32" />
          <Skeleton className="h-32" />
        </div>
        <Skeleton className="h-96" />
      </main>
    );
  }

  if (error) {
    return (
      <main className="container mx-auto px-4 py-8">
        <div className="text-center text-destructive">
          Error loading dashboard: {error.message}
        </div>
      </main>
    );
  }

  const sessions = history || [];
  const now = Date.now();
  const sevenDaysAgo = now - 7 * 24 * 60 * 60 * 1000;
  const thirtyDaysAgo = now - 30 * 24 * 60 * 60 * 1000;

  const last7Days = sessions.filter(s => Number(s.timestamp) / 1_000_000 > sevenDaysAgo).length;
  const last30Days = sessions.filter(s => Number(s.timestamp) / 1_000_000 > thirtyDaysAgo).length;
  const totalWorkouts = sessions.length;

  const recentSessions = [...sessions]
    .sort((a, b) => Number(b.timestamp) - Number(a.timestamp))
    .slice(0, 5);

  const hasData = sessions.length > 0;

  return (
    <main className="container mx-auto px-4 py-8 space-y-8">
      <div>
        <h1 className="text-4xl font-bold text-stone-900 dark:text-stone-50 mb-2">Dashboard</h1>
        <p className="text-stone-600 dark:text-stone-300">Track your fitness progress</p>
      </div>

      {!hasData ? (
        <div className="text-center py-16 space-y-6">
          <img 
            src="/assets/generated/fitness-empty-state.dim_1200x800.png" 
            alt="No workouts yet" 
            className="w-full max-w-2xl mx-auto rounded-2xl"
          />
          <div className="space-y-2">
            <h2 className="text-2xl font-semibold text-stone-900 dark:text-stone-50">
              Start Your Fitness Journey
            </h2>
            <p className="text-stone-600 dark:text-stone-300 max-w-md mx-auto">
              Create your first routine and log a workout to see your progress here
            </p>
          </div>
        </div>
      ) : (
        <>
          <div className="grid gap-6 md:grid-cols-3">
            <Card className="border-orange-200 dark:border-stone-700">
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Last 7 Days</CardTitle>
                <Calendar className="h-4 w-4 text-orange-600 dark:text-orange-400" />
              </CardHeader>
              <CardContent>
                <div className="text-3xl font-bold text-orange-600 dark:text-orange-400">{last7Days}</div>
                <p className="text-xs text-muted-foreground mt-1">workouts completed</p>
              </CardContent>
            </Card>

            <Card className="border-green-200 dark:border-emerald-700">
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Last 30 Days</CardTitle>
                <TrendingUp className="h-4 w-4 text-green-600 dark:text-green-400" />
              </CardHeader>
              <CardContent>
                <div className="text-3xl font-bold text-green-600 dark:text-green-400">{last30Days}</div>
                <p className="text-xs text-muted-foreground mt-1">workouts completed</p>
              </CardContent>
            </Card>

            <Card className="border-amber-200 dark:border-amber-700">
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Total Workouts</CardTitle>
                <Dumbbell className="h-4 w-4 text-amber-600 dark:text-amber-400" />
              </CardHeader>
              <CardContent>
                <div className="text-3xl font-bold text-amber-600 dark:text-amber-400">{totalWorkouts}</div>
                <p className="text-xs text-muted-foreground mt-1">all time</p>
              </CardContent>
            </Card>
          </div>

          <Card className="border-orange-200 dark:border-stone-700">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Clock className="w-5 h-5 text-orange-600 dark:text-orange-400" />
                Recent Workouts
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {recentSessions.map((session, idx) => {
                  const date = new Date(Number(session.timestamp) / 1_000_000);
                  return (
                    <div key={idx} className="flex items-center justify-between p-4 rounded-lg bg-orange-50 dark:bg-stone-800 border border-orange-100 dark:border-stone-700">
                      <div className="space-y-1">
                        <div className="font-medium text-stone-900 dark:text-stone-50">
                          {session.routineId || 'Custom Workout'}
                        </div>
                        <div className="text-sm text-muted-foreground">
                          {date.toLocaleDateString()} at {date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                        </div>
                      </div>
                      <Badge variant="secondary" className="bg-orange-100 dark:bg-orange-900/30 text-orange-700 dark:text-orange-300">
                        {session.exercises.length} exercises
                      </Badge>
                    </div>
                  );
                })}
              </div>
            </CardContent>
          </Card>
        </>
      )}
    </main>
  );
}
