import { useState } from 'react';
import { useCreateRoutine } from '../../hooks/useQueries';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '../ui/dialog';
import { Button } from '../ui/button';
import { Input } from '../ui/input';
import { Label } from '../ui/label';
import { Loader2, Plus } from 'lucide-react';
import { toast } from 'sonner';

export default function CreateRoutineDialog() {
  const [open, setOpen] = useState(false);
  const [name, setName] = useState('');
  const createRoutine = useCreateRoutine();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) return;

    try {
      const id = `routine-${Date.now()}`;
      await createRoutine.mutateAsync({
        id,
        name: name.trim(),
        exercises: [],
      });
      toast.success('Routine created successfully!');
      setName('');
      setOpen(false);
    } catch (error) {
      toast.error('Failed to create routine');
    }
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button>
          <Plus className="mr-2 h-4 w-4" />
          New Routine
        </Button>
      </DialogTrigger>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Create New Routine</DialogTitle>
        </DialogHeader>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="name">Routine Name</Label>
            <Input
              id="name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="e.g., Upper Body Day"
              required
            />
          </div>
          <Button type="submit" className="w-full" disabled={createRoutine.isPending || !name.trim()}>
            {createRoutine.isPending ? (
              <>
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                Creating...
              </>
            ) : (
              'Create Routine'
            )}
          </Button>
        </form>
      </DialogContent>
    </Dialog>
  );
}
