import { Home, Dumbbell, PlusCircle, History, User } from 'lucide-react';
import { cn } from '../lib/utils';

type Screen = 'dashboard' | 'routines' | 'log' | 'history' | 'profile';

interface AppNavProps {
  currentScreen: Screen;
  onScreenChange: (screen: Screen) => void;
}

const navItems = [
  { id: 'dashboard' as Screen, label: 'Dashboard', icon: Home },
  { id: 'routines' as Screen, label: 'Routines', icon: Dumbbell },
  { id: 'log' as Screen, label: 'Log', icon: PlusCircle },
  { id: 'history' as Screen, label: 'History', icon: History },
  { id: 'profile' as Screen, label: 'Profile', icon: User },
];

export default function AppNav({ currentScreen, onScreenChange }: AppNavProps) {
  return (
    <>
      {/* Mobile bottom navigation */}
      <nav className="md:hidden fixed bottom-0 left-0 right-0 z-50 bg-white dark:bg-stone-900 border-t border-orange-200/50 dark:border-stone-700/50">
        <div className="grid grid-cols-5 h-16">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = currentScreen === item.id;
            return (
              <button
                key={item.id}
                onClick={() => onScreenChange(item.id)}
                className={cn(
                  'flex flex-col items-center justify-center gap-1 transition-colors',
                  isActive
                    ? 'text-orange-600 dark:text-orange-400'
                    : 'text-stone-500 dark:text-stone-400 hover:text-orange-500 dark:hover:text-orange-300'
                )}
              >
                <Icon className="w-5 h-5" />
                <span className="text-xs font-medium">{item.label}</span>
              </button>
            );
          })}
        </div>
      </nav>

      {/* Desktop top navigation */}
      <nav className="hidden md:block border-b border-orange-200/50 dark:border-stone-700/50 bg-white/60 dark:bg-stone-900/60 backdrop-blur-sm">
        <div className="container mx-auto px-4">
          <div className="flex gap-1">
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = currentScreen === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => onScreenChange(item.id)}
                  className={cn(
                    'flex items-center gap-2 px-4 py-3 font-medium transition-colors border-b-2',
                    isActive
                      ? 'text-orange-600 dark:text-orange-400 border-orange-600 dark:border-orange-400'
                      : 'text-stone-600 dark:text-stone-300 border-transparent hover:text-orange-500 dark:hover:text-orange-300'
                  )}
                >
                  <Icon className="w-4 h-4" />
                  {item.label}
                </button>
              );
            })}
          </div>
        </div>
      </nav>
    </>
  );
}
