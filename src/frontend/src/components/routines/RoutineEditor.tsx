import { useState, useEffect } from 'react';
import { useGetRoutine, useUpdateRoutine, useDeleteRoutine } from '../../hooks/useQueries';
import { Card, CardContent, CardHeader, CardTitle } from '../ui/card';
import { Button } from '../ui/button';
import { Input } from '../ui/input';
import { Label } from '../ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../ui/select';
import { AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle, AlertDialogTrigger } from '../ui/alert-dialog';
import { Loader2, Save, Trash2, Plus, X, Edit } from 'lucide-react';
import { toast } from 'sonner';
import type { Exercise } from '../../backend';

interface RoutineEditorProps {
  routineId: string | null;
  onClose: () => void;
}

export default function RoutineEditor({ routineId, onClose }: RoutineEditorProps) {
  const { data: routine, isLoading } = useGetRoutine(routineId);
  const updateRoutine = useUpdateRoutine();
  const deleteRoutine = useDeleteRoutine();

  const [name, setName] = useState('');
  const [exercises, setExercises] = useState<Exercise[]>([]);

  useEffect(() => {
    if (routine) {
      setName(routine.name);
      setExercises(routine.exercises);
    }
  }, [routine]);

  const handleAddExercise = () => {
    setExercises([
      ...exercises,
      {
        name: '',
        exerciseType: {
          __kind__: 'weightAndReps',
          weightAndReps: { weight: 0, reps: BigInt(0) },
        },
      },
    ]);
  };

  const handleRemoveExercise = (index: number) => {
    setExercises(exercises.filter((_, i) => i !== index));
  };

  const handleExerciseChange = (index: number, field: string, value: any) => {
    const updated = [...exercises];
    if (field === 'name') {
      updated[index] = { ...updated[index], name: value };
    } else if (field === 'type') {
      if (value === 'weightAndReps') {
        updated[index] = {
          ...updated[index],
          exerciseType: {
            __kind__: 'weightAndReps',
            weightAndReps: { weight: 0, reps: BigInt(0) },
          },
        };
      } else {
        updated[index] = {
          ...updated[index],
          exerciseType: {
            __kind__: 'timed',
            timed: { durationSeconds: BigInt(0) },
          },
        };
      }
    } else if (field === 'weight' && updated[index].exerciseType.__kind__ === 'weightAndReps') {
      updated[index] = {
        ...updated[index],
        exerciseType: {
          __kind__: 'weightAndReps',
          weightAndReps: {
            ...updated[index].exerciseType.weightAndReps,
            weight: parseFloat(value) || 0,
          },
        },
      };
    } else if (field === 'reps' && updated[index].exerciseType.__kind__ === 'weightAndReps') {
      updated[index] = {
        ...updated[index],
        exerciseType: {
          __kind__: 'weightAndReps',
          weightAndReps: {
            ...updated[index].exerciseType.weightAndReps,
            reps: BigInt(parseInt(value) || 0),
          },
        },
      };
    } else if (field === 'duration' && updated[index].exerciseType.__kind__ === 'timed') {
      updated[index] = {
        ...updated[index],
        exerciseType: {
          __kind__: 'timed',
          timed: { durationSeconds: BigInt(parseInt(value) || 0) },
        },
      };
    }
    setExercises(updated);
  };

  const handleSave = async () => {
    if (!routineId || !name.trim()) return;

    try {
      await updateRoutine.mutateAsync({
        id: routineId,
        name: name.trim(),
        exercises,
      });
      toast.success('Routine updated successfully!');
    } catch (error) {
      toast.error('Failed to update routine');
    }
  };

  const handleDelete = async () => {
    if (!routineId) return;

    try {
      await deleteRoutine.mutateAsync(routineId);
      toast.success('Routine deleted successfully!');
      onClose();
    } catch (error) {
      toast.error('Failed to delete routine');
    }
  };

  if (!routineId) {
    return (
      <Card className="border-orange-200 dark:border-stone-700">
        <CardContent className="flex items-center justify-center h-[500px]">
          <div className="text-center space-y-2">
            <Edit className="w-12 h-12 mx-auto text-muted-foreground" />
            <p className="text-muted-foreground">Select a routine to edit</p>
          </div>
        </CardContent>
      </Card>
    );
  }

  if (isLoading) {
    return (
      <Card className="border-orange-200 dark:border-stone-700">
        <CardContent className="flex items-center justify-center h-[500px]">
          <Loader2 className="w-8 h-8 animate-spin text-orange-600 dark:text-orange-400" />
        </CardContent>
      </Card>
    );
  }

  return (
    <Card className="border-orange-200 dark:border-stone-700">
      <CardHeader>
        <CardTitle className="flex items-center justify-between">
          <span>Edit Routine</span>
          <div className="flex gap-2">
            <Button variant="outline" size="sm" onClick={onClose}>
              Cancel
            </Button>
            <AlertDialog>
              <AlertDialogTrigger asChild>
                <Button variant="destructive" size="sm">
                  <Trash2 className="w-4 h-4" />
                </Button>
              </AlertDialogTrigger>
              <AlertDialogContent>
                <AlertDialogHeader>
                  <AlertDialogTitle>Delete Routine?</AlertDialogTitle>
                  <AlertDialogDescription>
                    This action cannot be undone. This will permanently delete the routine.
                  </AlertDialogDescription>
                </AlertDialogHeader>
                <AlertDialogFooter>
                  <AlertDialogCancel>Cancel</AlertDialogCancel>
                  <AlertDialogAction onClick={handleDelete} className="bg-destructive text-destructive-foreground">
                    Delete
                  </AlertDialogAction>
                </AlertDialogFooter>
              </AlertDialogContent>
            </AlertDialog>
          </div>
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-6">
        <div className="space-y-2">
          <Label htmlFor="routine-name">Routine Name</Label>
          <Input
            id="routine-name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="e.g., Upper Body Day"
          />
        </div>

        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <Label>Exercises</Label>
            <Button type="button" variant="outline" size="sm" onClick={handleAddExercise}>
              <Plus className="w-4 h-4 mr-1" />
              Add Exercise
            </Button>
          </div>

          <div className="space-y-3 max-h-[300px] overflow-y-auto pr-2">
            {exercises.map((exercise, index) => (
              <div key={index} className="p-4 rounded-lg border border-orange-100 dark:border-stone-700 bg-orange-50/50 dark:bg-stone-800/50 space-y-3">
                <div className="flex items-start gap-2">
                  <Input
                    value={exercise.name}
                    onChange={(e) => handleExerciseChange(index, 'name', e.target.value)}
                    placeholder="Exercise name"
                    className="flex-1"
                  />
                  <Button
                    type="button"
                    variant="ghost"
                    size="sm"
                    onClick={() => handleRemoveExercise(index)}
                  >
                    <X className="w-4 h-4" />
                  </Button>
                </div>

                <div className="grid grid-cols-2 gap-2">
                  <Select
                    value={exercise.exerciseType.__kind__}
                    onValueChange={(value) => handleExerciseChange(index, 'type', value)}
                  >
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="weightAndReps">Weight & Reps</SelectItem>
                      <SelectItem value="timed">Timed</SelectItem>
                    </SelectContent>
                  </Select>

                  {exercise.exerciseType.__kind__ === 'weightAndReps' ? (
                    <>
                      <Input
                        type="number"
                        value={exercise.exerciseType.weightAndReps.weight}
                        onChange={(e) => handleExerciseChange(index, 'weight', e.target.value)}
                        placeholder="Weight (lbs)"
                      />
                      <Input
                        type="number"
                        value={Number(exercise.exerciseType.weightAndReps.reps)}
                        onChange={(e) => handleExerciseChange(index, 'reps', e.target.value)}
                        placeholder="Reps"
                        className="col-span-2"
                      />
                    </>
                  ) : (
                    <Input
                      type="number"
                      value={Number(exercise.exerciseType.timed.durationSeconds)}
                      onChange={(e) => handleExerciseChange(index, 'duration', e.target.value)}
                      placeholder="Duration (seconds)"
                    />
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>

        <Button onClick={handleSave} disabled={updateRoutine.isPending || !name.trim()} className="w-full">
          {updateRoutine.isPending ? (
            <>
              <Loader2 className="mr-2 h-4 w-4 animate-spin" />
              Saving...
            </>
          ) : (
            <>
              <Save className="mr-2 h-4 w-4" />
              Save Changes
            </>
          )}
        </Button>
      </CardContent>
    </Card>
  );
}
