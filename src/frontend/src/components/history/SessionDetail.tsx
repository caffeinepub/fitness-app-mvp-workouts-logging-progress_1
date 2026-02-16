import { Card, CardContent, CardHeader, CardTitle } from '../ui/card';
import { Badge } from '../ui/badge';
import { Separator } from '../ui/separator';
import { Calendar, Dumbbell, X } from 'lucide-react';
import { Button } from '../ui/button';
import type { WorkoutSession } from '../../backend';

interface SessionDetailProps {
  session: WorkoutSession | null;
  onClose: () => void;
}

export default function SessionDetail({ session, onClose }: SessionDetailProps) {
  if (!session) {
    return (
      <Card className="border-orange-200 dark:border-stone-700">
        <CardContent className="flex items-center justify-center h-[500px]">
          <div className="text-center space-y-2">
            <Dumbbell className="w-12 h-12 mx-auto text-muted-foreground" />
            <p className="text-muted-foreground">Select a workout to view details</p>
          </div>
        </CardContent>
      </Card>
    );
  }

  const date = new Date(Number(session.timestamp) / 1_000_000);

  // Group exercises by name to show sets
  const exerciseGroups = session.exercises.reduce((acc, exercise) => {
    if (!acc[exercise.name]) {
      acc[exercise.name] = [];
    }
    acc[exercise.name].push(exercise);
    return acc;
  }, {} as Record<string, typeof session.exercises>);

  return (
    <Card className="border-orange-200 dark:border-stone-700">
      <CardHeader>
        <CardTitle className="flex items-center justify-between">
          <span>Workout Details</span>
          <Button variant="ghost" size="sm" onClick={onClose}>
            <X className="w-4 h-4" />
          </Button>
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-6">
        <div className="space-y-2">
          <div className="flex items-center gap-2 text-sm text-muted-foreground">
            <Calendar className="w-4 h-4" />
            {date.toLocaleDateString()} at{' '}
            {date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
          </div>
          <div className="font-semibold text-lg text-stone-900 dark:text-stone-50">
            {session.routineId || 'Custom Workout'}
          </div>
        </div>

        <Separator />

        <div className="space-y-4 max-h-[400px] overflow-y-auto pr-2">
          {Object.entries(exerciseGroups).map(([exerciseName, exercises], index) => (
            <div key={index} className="space-y-2">
              <h3 className="font-semibold text-stone-900 dark:text-stone-50">
                {exerciseName}
              </h3>
              <div className="space-y-1">
                {exercises.map((exercise, setIndex) => (
                  <div
                    key={setIndex}
                    className="flex items-center gap-3 p-3 rounded-lg bg-orange-50 dark:bg-stone-800 border border-orange-100 dark:border-stone-700"
                  >
                    <span className="text-sm font-medium text-muted-foreground w-12">
                      Set {setIndex + 1}
                    </span>
                    {exercise.exerciseType.__kind__ === 'weightAndReps' ? (
                      <div className="flex gap-4 text-sm">
                        <Badge variant="secondary" className="bg-orange-100 dark:bg-orange-900/30 text-orange-700 dark:text-orange-300">
                          {exercise.exerciseType.weightAndReps.weight} lbs
                        </Badge>
                        <Badge variant="secondary" className="bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-300">
                          {Number(exercise.exerciseType.weightAndReps.reps)} reps
                        </Badge>
                      </div>
                    ) : (
                      <Badge variant="secondary" className="bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-300">
                        {Number(exercise.exerciseType.timed.durationSeconds)}s
                      </Badge>
                    )}
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}
