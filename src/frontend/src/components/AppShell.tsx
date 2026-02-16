import { useGetCallerUserProfile } from '../hooks/useUserProfile';
import AppHeader from './AppHeader';
import AppNav from './AppNav';
import DashboardPage from '../pages/DashboardPage';
import RoutinesPage from '../pages/RoutinesPage';
import LogWorkoutPage from '../pages/LogWorkoutPage';
import HistoryPage from '../pages/HistoryPage';
import ProfilePage from '../pages/ProfilePage';

type Screen = 'dashboard' | 'routines' | 'log' | 'history' | 'profile';

interface AppShellProps {
  currentScreen: Screen;
  onScreenChange: (screen: Screen) => void;
}

export default function AppShell({ currentScreen, onScreenChange }: AppShellProps) {
  const { data: userProfile } = useGetCallerUserProfile();

  const renderScreen = () => {
    switch (currentScreen) {
      case 'dashboard':
        return <DashboardPage />;
      case 'routines':
        return <RoutinesPage />;
      case 'log':
        return <LogWorkoutPage />;
      case 'history':
        return <HistoryPage />;
      case 'profile':
        return <ProfilePage />;
      default:
        return <DashboardPage />;
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-amber-50 via-orange-50 to-green-50 dark:from-stone-900 dark:via-stone-800 dark:to-emerald-950">
      <AppHeader userName={userProfile?.name} />
      <div className="pb-20 md:pb-0">
        {renderScreen()}
      </div>
      <AppNav currentScreen={currentScreen} onScreenChange={onScreenChange} />
    </div>
  );
}
