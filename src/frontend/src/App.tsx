import { useInternetIdentity } from './hooks/useInternetIdentity';
import { useActor } from './hooks/useActor';
import { useGetCallerUserProfile } from './hooks/useUserProfile';
import { useState } from 'react';
import AppShell from './components/AppShell';
import ProfileSetupModal from './components/ProfileSetupModal';
import LoginButton from './components/LoginButton';
import { Dumbbell } from 'lucide-react';

type Screen = 'dashboard' | 'routines' | 'log' | 'history' | 'profile';

export default function App() {
  const { identity, isInitializing } = useInternetIdentity();
  const { actor, isFetching: actorFetching } = useActor();
  const { data: userProfile, isLoading: profileLoading, isFetched } = useGetCallerUserProfile();
  const [currentScreen, setCurrentScreen] = useState<Screen>('dashboard');

  const isAuthenticated = !!identity;
  const showProfileSetup = isAuthenticated && !profileLoading && isFetched && userProfile === null;

  if (isInitializing || actorFetching) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-amber-50 via-orange-50 to-green-50 dark:from-stone-900 dark:via-stone-800 dark:to-emerald-950">
        <div className="text-center space-y-4">
          <Dumbbell className="w-16 h-16 mx-auto text-orange-600 dark:text-orange-400 animate-pulse" />
          <p className="text-muted-foreground">Loading...</p>
        </div>
      </div>
    );
  }

  if (!isAuthenticated) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center bg-gradient-to-br from-amber-50 via-orange-50 to-green-50 dark:from-stone-900 dark:via-stone-800 dark:to-emerald-950 p-4">
        <div className="max-w-2xl w-full text-center space-y-8">
          <img 
            src="/assets/generated/fitness-logo.dim_512x512.png" 
            alt="FitTrack Logo" 
            className="w-32 h-32 mx-auto"
          />
          <div className="space-y-4">
            <h1 className="text-5xl font-bold text-stone-900 dark:text-stone-50">
              Welcome to FitTrack
            </h1>
            <p className="text-xl text-stone-600 dark:text-stone-300">
              Track your workouts, build routines, and achieve your fitness goals
            </p>
          </div>
          <div className="flex justify-center">
            <LoginButton />
          </div>
          <img 
            src="/assets/generated/fitness-hero.dim_1600x900.png" 
            alt="Fitness Hero" 
            className="w-full max-w-3xl mx-auto rounded-2xl shadow-2xl"
          />
        </div>
      </div>
    );
  }

  return (
    <>
      <AppShell currentScreen={currentScreen} onScreenChange={setCurrentScreen} />
      {showProfileSetup && <ProfileSetupModal />}
    </>
  );
}
