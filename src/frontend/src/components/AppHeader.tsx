import LoginButton from './LoginButton';
import { Dumbbell } from 'lucide-react';

interface AppHeaderProps {
  userName?: string;
}

export default function AppHeader({ userName }: AppHeaderProps) {
  return (
    <header className="sticky top-0 z-50 w-full border-b border-orange-200/50 dark:border-stone-700/50 bg-white/80 dark:bg-stone-900/80 backdrop-blur-lg">
      <div className="container mx-auto px-4 h-16 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <img 
            src="/assets/generated/fitness-logo.dim_512x512.png" 
            alt="FitTrack" 
            className="w-10 h-10"
          />
          <div className="flex items-center gap-2">
            <h1 className="text-xl font-bold text-stone-900 dark:text-stone-50">FitTrack</h1>
            {userName && (
              <span className="hidden sm:inline text-sm text-muted-foreground">
                • {userName}
              </span>
            )}
          </div>
        </div>
        <LoginButton />
      </div>
    </header>
  );
}
