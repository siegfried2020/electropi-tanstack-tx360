import { createContext, useContext, useState, type ReactNode } from 'react';

type View = 'onboarding' | 'home' | 'documents';

interface OnboardingContextValue {
  currentView: View;
  setCurrentView: (v: View) => void;
  currentIndex: number;
  setCurrentIndex: (i: number) => void;
  completedSteps: number;
  setCompletedSteps: (n: number) => void;
  isOnboardingDismissed: boolean;
  setIsOnboardingDismissed: (b: boolean) => void;
  restart: () => void;
  totalSteps: number;
}

const OnboardingContext = createContext<OnboardingContextValue | null>(null);

export function OnboardingProvider({ children }: { children: ReactNode }) {
  const [currentView, setCurrentView] = useState<View>('onboarding');
  const [currentIndex, setCurrentIndex] = useState(0);
  const [completedSteps, setCompletedSteps] = useState(0);
  const [isOnboardingDismissed, setIsOnboardingDismissed] = useState(false);

  const restart = () => {
    setCurrentIndex(0);
    setCompletedSteps(0);
    setIsOnboardingDismissed(false);
    setCurrentView('onboarding');
  };

  return (
    <OnboardingContext.Provider
      value={{
        currentView, setCurrentView,
        currentIndex, setCurrentIndex,
        completedSteps, setCompletedSteps,
        isOnboardingDismissed, setIsOnboardingDismissed,
        restart,
        totalSteps: 12,
      }}
    >
      {children}
    </OnboardingContext.Provider>
  );
}

export function useOnboarding() {
  const ctx = useContext(OnboardingContext);
  if (!ctx) throw new Error('useOnboarding must be used inside <OnboardingProvider>');
  return ctx;
}