import { useState } from 'react';
import { useLogWorkoutSession } from '../../hooks/useQueries';
import { Card, CardContent, CardHeader, CardTitle } from '../ui/card';
import { Button } from '../ui/button';
import { Input } from '../ui/input';
import { Label } from '../ui/label';
import { Separator } from '../ui/separator';
import { Loader2, Save, Plus, X, ArrowLeft } from 'lucide-react';
import { toast } from 'sonner';
import type { Routine, Exercise } from '../../backend';

interface WorkoutLoggerFormProps {
  routine: Routine;
  onCancel: () => void;
}

interface ExerciseLog {
  exerciseIndex: number;
  sets: Array<{
    weight?: number;
    reps?: number;
    duration?: number;
  }>;
}

export default function WorkoutLoggerForm({ routine, onCancel }: WorkoutLoggerFormProps) {
  const logWorkout = useLogWorkoutSession();
  const [exerciseLogs, setExerciseLogs] = useState<ExerciseLog[]>(
    routine.exercises.map((_, index) => ({
      exerciseIndex: index,
      sets: [{}],
    }))
  );

  const handleAddSet = (exerciseIndex: number) => {
    setExerciseLogs(
      exerciseLogs.map((log) =>
        log.exerciseIndex === exerciseIndex
          ? { ...log, sets: [...log.sets, {}] }
          : log
      )
    );
  };

  const handleRemoveSet = (exerciseIndex: number, setIndex: number) => {
    setExerciseLogs(
      exerciseLogs.map((log) =>
        log.exerciseIndex === exerciseIndex
          ? { ...log, sets: log.sets.filter((_, i) => i !== setIndex) }
          : log
      )
    );
  };

  const handleSetChange = (
    exerciseIndex: number,
    setIndex: number,
    field: string,
    value: string
  ) => {
    setExerciseLogs(
      exerciseLogs.map((log) =>
        log.exerciseIndex === exerciseIndex
          ? {
              ...log,
              sets: log.sets.map((set, i) =>
                i === setIndex
                  ? { ...set, [field]: parseFloat(value) || 0 }
                  : set
              ),
            }
          : log
      )
    );
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    const exercises: Exercise[] = [];
    exerciseLogs.forEach((log) => {
      const templateExercise = routine.exercises[log.exerciseIndex];
      log.sets.forEach((set) => {
        if (templateExercise.exerciseType.__kind__ === 'weightAndReps') {
          exercises.push({
            name: templateExercise.name,
            exerciseType: {
              __kind__: 'weightAndReps',
              weightAndReps: {
                weight: set.weight || 0,
                reps: BigInt(set.reps || 0),
              },
            },
          });
        } else {
          exercises.push({
            name: templateExercise.name,
            exerciseType: {
              __kind__: 'timed',
              timed: {
                durationSeconds: BigInt(set.duration || 0),
              },
            },
          });
        }
      });
    });

    try {
      await logWorkout.mutateAsync({
        routineId: routine.id,
        exercises,
        timestamp: BigInt(Date.now() * 1_000_000),
      });
      toast.success('Workout logged successfully!');
      onCancel();
    } catch (error) {
      toast.error('Failed to log workout');
    }
  };

  return (
    <Card className="border-orange-200 dark:border-stone-700">
      <CardHeader>
        <CardTitle className="flex items-center justify-between">
          <span>{routine.name}</span>
          <Button variant="ghost" size="sm" onClick={onCancel}>
            <ArrowLeft className="w-4 h-4 mr-1" />
            Back
          </Button>
        </CardTitle>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="space-y-6 max-h-[500px] overflow-y-auto pr-2">
            {routine.exercises.map((exercise, exerciseIndex) => {
              const log = exerciseLogs.find((l) => l.exerciseIndex === exerciseIndex);
              if (!log) return null;

              return (
                <div key={exerciseIndex} className="space-y-3">
                  <div className="flex items-center justify-between">
                    <h3 className="font-semibold text-stone-900 dark:text-stone-50">
                      {exercise.name}
                    </h3>
                    <Button
                      type="button"
                      variant="outline"
                      size="sm"
                      onClick={() => handleAddSet(exerciseIndex)}
                    >
                      <Plus className="w-4 h-4 mr-1" />
                      Add Set
                    </Button>
                  </div>

                  <div className="space-y-2">
                    {log.sets.map((set, setIndex) => (
                      <div
                        key={setIndex}
                        className="flex items-center gap-2 p-3 rounded-lg bg-orange-50 dark:bg-stone-800 border border-orange-100 dark:border-stone-700"
                      >
                        <span className="text-sm font-medium text-muted-foreground w-12">
                          Set {setIndex + 1}
                        </span>

                        {exercise.exerciseType.__kind__ === 'weightAndReps' ? (
                          <>
                            <div className="flex-1">
                              <Input
                                type="number"
                                step="0.1"
                                value={set.weight || ''}
                                onChange={(e) =>
                                  handleSetChange(
                                    exerciseIndex,
                                    setIndex,
                                    'weight',
                                    e.target.value
                                  )
                                }
                                placeholder="Weight (lbs)"
                              />
                            </div>
                            <div className="flex-1">
                              <Input
                                type="number"
                                value={set.reps || ''}
                                onChange={(e) =>
                                  handleSetChange(
                                    exerciseIndex,
                                    setIndex,
                                    'reps',
                                    e.target.value
                                  )
                                }
                                placeholder="Reps"
                              />
                            </div>
                          </>
                        ) : (
                          <div className="flex-1">
                            <Input
                              type="number"
                              value={set.duration || ''}
                              onChange={(e) =>
                                handleSetChange(
                                  exerciseIndex,
                                  setIndex,
                                  'duration',
                                  e.target.value
                                )
                              }
                              placeholder="Duration (seconds)"
                            />
                          </div>
                        )}

                        {log.sets.length > 1 && (
                          <Button
                            type="button"
                            variant="ghost"
                            size="sm"
                            onClick={() => handleRemoveSet(exerciseIndex, setIndex)}
                          >
                            <X className="w-4 h-4" />
                          </Button>
                        )}
                      </div>
                    ))}
                  </div>

                  {exerciseIndex < routine.exercises.length - 1 && (
                    <Separator className="my-4" />
                  )}
                </div>
              );
            })}
          </div>

          <Button type="submit" className="w-full" disabled={logWorkout.isPending}>
            {logWorkout.isPending ? (
              <>
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                Logging...
              </>
            ) : (
              <>
                <Save className="mr-2 h-4 w-4" />
                Complete Workout
              </>
            )}
          </Button>
        </form>
      </CardContent>
    </Card>
  );
}
