import { createFileRoute } from '@tanstack/react-router'
import Strategy from '@/modules/Strategy/Strategy'
import { OnboardingFlow } from '@/components/OnboardingFlow';
import { useState } from 'react';

export const Route = createFileRoute('/')({
  component: RouteComponent,
})

function RouteComponent(){
  const [currentView, setCurrentView] = useState<'onboarding' | 'home' | 'documents'>('onboarding');
  
  // Track onboarding progress globally
  const [currentIndex, setCurrentIndex] = useState(0);
  const [completedSteps, setCompletedSteps] = useState(0);
  const [isOnboardingDismissed, setIsOnboardingDismissed] = useState(false);
  const handleJumpToSlide = (slideIndex: number) => {
    setCurrentIndex(slideIndex);
    setCurrentView('onboarding');
  };
  const totalSteps = 12;

  const handleNextSlide = (newIndex: number) => {
    setCurrentIndex(newIndex);
    if (newIndex > completedSteps) {
      setCompletedSteps(newIndex);
    }
  };

  const handlePrevSlide = (newIndex: number) => {
    setCurrentIndex(newIndex);
  };

  const handleGoToHome = () => {
    setCurrentView('home');
  };

  const handleResumeOnboarding = () => {
    setCurrentView('onboarding');
  };

  const handleDismissOnboarding = () => {
    setIsOnboardingDismissed(true);
  };

  return (
    <div className="min-h-screen bg-[#F0F2F5] font-sans overflow-hidden" >
      {currentView === 'onboarding' ? (
        <OnboardingFlow 
          currentIndex={currentIndex}
          onNext={handleNextSlide}
          onPrev={handlePrevSlide}
          onGoToHome={handleGoToHome}
        />
      )  : (
        <Strategy onboardingProgress={{
            completed: completedSteps,
            total: totalSteps,
            percentage: Math.round((completedSteps / totalSteps) * 100)
          }}
          onResumeOnboarding={handleResumeOnboarding}
          onDismissOnboarding={handleDismissOnboarding}
          isOnboardingDismissed={isOnboardingDismissed}
          onNavigate={setCurrentView}
          onJumpToSlide={handleJumpToSlide} />
      )}
    </div>
  )
}