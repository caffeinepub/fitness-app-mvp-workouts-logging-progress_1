import { Card, CardContent, CardHeader, CardTitle } from '../ui/card';
import { Badge } from '../ui/badge';
import { ScrollArea } from '../ui/scroll-area';
import { History, ChevronRight } from 'lucide-react';
import { cn } from '../../lib/utils';
import type { WorkoutSession } from '../../backend';

interface HistoryListProps {
  sessions: WorkoutSession[];
  selectedSession: WorkoutSession | null;
  onSelect: (session: WorkoutSession) => void;
}

export default function HistoryList({ sessions, selectedSession, onSelect }: HistoryListProps) {
  const sortedSessions = [...sessions].sort(
    (a, b) => Number(b.timestamp) - Number(a.timestamp)
  );

  if (sessions.length === 0) {
    return (
      <Card className="border-orange-200 dark:border-stone-700">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <History className="w-5 h-5 text-orange-600 dark:text-orange-400" />
            Workout History
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="text-center py-12 space-y-4">
            <img 
              src="/assets/generated/fitness-empty-state.dim_1200x800.png" 
              alt="No history" 
              className="w-full max-w-md mx-auto rounded-lg opacity-60"
            />
            <div className="space-y-2">
              <p className="text-stone-600 dark:text-stone-300 font-medium">No workouts logged yet</p>
              <p className="text-sm text-muted-foreground">Start logging workouts to see your history</p>
            </div>
          </div>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card className="border-orange-200 dark:border-stone-700">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <History className="w-5 h-5 text-orange-600 dark:text-orange-400" />
          Workout History ({sessions.length})
        </CardTitle>
      </CardHeader>
      <CardContent>
        <ScrollArea className="h-[500px] pr-4">
          <div className="space-y-2">
            {sortedSessions.map((session, index) => {
              const date = new Date(Number(session.timestamp) / 1_000_000);
              const isSelected = selectedSession?.timestamp === session.timestamp;

              return (
                <button
                  key={index}
                  onClick={() => onSelect(session)}
                  className={cn(
                    'w-full text-left p-4 rounded-lg border-2 transition-all hover:shadow-md',
                    isSelected
                      ? 'border-orange-500 dark:border-orange-400 bg-orange-50 dark:bg-orange-900/20'
                      : 'border-orange-100 dark:border-stone-700 bg-white dark:bg-stone-800 hover:border-orange-300 dark:hover:border-stone-600'
                  )}
                >
                  <div className="flex items-center justify-between">
                    <div className="space-y-1 flex-1">
                      <div className="font-semibold text-stone-900 dark:text-stone-50">
                        {session.routineId || 'Custom Workout'}
                      </div>
                      <div className="text-sm text-muted-foreground">
                        {date.toLocaleDateString()} at{' '}
                        {date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                      </div>
                      <Badge variant="secondary" className="bg-orange-100 dark:bg-orange-900/30 text-orange-700 dark:text-orange-300">
                        {session.exercises.length} exercises
                      </Badge>
                    </div>
                    <ChevronRight className="w-5 h-5 text-muted-foreground" />
                  </div>
                </button>
              );
            })}
          </div>
        </ScrollArea>
      </CardContent>
    </Card>
  );
}
