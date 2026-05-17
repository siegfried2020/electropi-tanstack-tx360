import { createFileRoute } from '@tanstack/react-router';
import Strategy from '@/modules/Strategy/Strategy';
import { OnboardingFlow } from '@/components/OnboardingFlow';
import { useOnboarding } from '@/context/OnboardingContext';

export const Route = createFileRoute('/')({
  component: RouteComponent,
});

function RouteComponent() {
  const {
    currentView, setCurrentView,
    currentIndex, setCurrentIndex,
    completedSteps, setCompletedSteps,
    isOnboardingDismissed, setIsOnboardingDismissed,
    totalSteps,
  } = useOnboarding();

  const handleNextSlide = (newIndex: number) => {
    setCurrentIndex(newIndex);
    if (newIndex > completedSteps) setCompletedSteps(newIndex);
  };

  const handleJumpToSlide = (slideIndex: number) => {
    setCurrentIndex(slideIndex);
    setCurrentView('onboarding');
  };

  return (
    <div className="min-h-screen bg-[#F0F2F5] font-sans overflow-hidden">
      {currentView === 'onboarding' ? (
        <OnboardingFlow
          currentIndex={currentIndex}
          onNext={handleNextSlide}
          onPrev={setCurrentIndex}
          onGoToHome={() => setCurrentView('home')}
        />
      ) : (
        <Strategy
          onboardingProgress={{
            completed: completedSteps,
            total: totalSteps,
            percentage: Math.round((completedSteps / totalSteps) * 100),
          }}
          onResumeOnboarding={() => setCurrentView('onboarding')}
          onDismissOnboarding={() => setIsOnboardingDismissed(true)}
          isOnboardingDismissed={isOnboardingDismissed}
          onNavigate={setCurrentView}
          onJumpToSlide={handleJumpToSlide}
        />
      )}
    </div>
  );
}