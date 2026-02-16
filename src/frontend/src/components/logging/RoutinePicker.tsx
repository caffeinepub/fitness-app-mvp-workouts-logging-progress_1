import { Card, CardContent, CardHeader, CardTitle } from '../ui/card';
import { Button } from '../ui/button';
import { Badge } from '../ui/badge';
import { Dumbbell, ChevronRight } from 'lucide-react';
import type { Routine } from '../../backend';

interface RoutinePickerProps {
  routines: Routine[];
  onSelect: (routine: Routine) => void;
}

export default function RoutinePicker({ routines, onSelect }: RoutinePickerProps) {
  if (routines.length === 0) {
    return (
      <Card className="border-orange-200 dark:border-stone-700">
        <CardContent className="py-12">
          <div className="text-center space-y-4">
            <img 
              src="/assets/generated/fitness-empty-state.dim_1200x800.png" 
              alt="No routines" 
              className="w-full max-w-md mx-auto rounded-lg opacity-60"
            />
            <div className="space-y-2">
              <p className="text-stone-600 dark:text-stone-300 font-medium">No routines available</p>
              <p className="text-sm text-muted-foreground">Create a routine first to log workouts</p>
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
          <Dumbbell className="w-5 h-5 text-orange-600 dark:text-orange-400" />
          Select a Routine
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="grid gap-3 md:grid-cols-2 lg:grid-cols-3">
          {routines.map((routine) => (
            <button
              key={routine.id}
              onClick={() => onSelect(routine)}
              className="text-left p-4 rounded-lg border-2 border-orange-100 dark:border-stone-700 bg-white dark:bg-stone-800 hover:border-orange-300 dark:hover:border-stone-600 hover:shadow-md transition-all"
            >
              <div className="space-y-2">
                <div className="font-semibold text-stone-900 dark:text-stone-50">
                  {routine.name}
                </div>
                <Badge variant="secondary" className="bg-orange-100 dark:bg-orange-900/30 text-orange-700 dark:text-orange-300">
                  {routine.exercises.length} exercises
                </Badge>
                <div className="flex items-center text-sm text-muted-foreground">
                  Start workout
                  <ChevronRight className="w-4 h-4 ml-1" />
                </div>
              </div>
            </button>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}
