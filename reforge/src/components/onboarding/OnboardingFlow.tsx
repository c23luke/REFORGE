import { useState } from 'react';
import { Navigate } from 'react-router-dom';
import { useAppState } from '../../context/AppContext';
import { WelcomeStep } from './WelcomeStep';
import { ProfileStep } from './ProfileStep';
import { ExperienceStep } from './ExperienceStep';
import { EquipmentStep } from './EquipmentStep';
import { GoalsStep } from './GoalsStep';

const STEPS = ['welcome', 'profile', 'experience', 'equipment', 'goals'] as const;

export function OnboardingFlow() {
  const { state, dispatch } = useAppState();
  const [stepIndex, setStepIndex] = useState(() => state.user ? 1 : 0);

  if (state.user?.onboardingComplete) {
    return <Navigate to={state.user.calibrationComplete ? '/' : '/onboarding/calibration'} replace />;
  }

  const currentStep = STEPS[stepIndex];
  const totalSteps = STEPS.length;

  const handleNext = () => {
    // After goals, navigate to calibration
    if (currentStep === 'goals') {
      window.location.href = '/onboarding/calibration';
      return;
    }
    if (stepIndex < totalSteps - 1) {
      setStepIndex(prev => prev + 1);
    }
  };

  const renderStep = () => {
    switch (currentStep) {
      case 'welcome':
        return <WelcomeStep onNext={() => setStepIndex(1)} />;
      case 'profile':
        return <ProfileStep onNext={handleNext} />;
      case 'experience':
        return <ExperienceStep onNext={handleNext} />;
      case 'equipment':
        return <EquipmentStep onNext={handleNext} />;
      case 'goals':
        return <GoalsStep onNext={handleNext} />;
      default:
        return null;
    }
  };

  return (
    <div className="min-h-screen bg-surface-900">
      {currentStep !== 'welcome' && (
        <div className="flex justify-center gap-1.5 pt-4 pb-2">
          {STEPS.slice(1).map((_, i) => (
            <div
              key={i}
              className={`w-2 h-2 rounded-full transition-colors ${
                i < stepIndex - 1 ? 'bg-electric-500' : i === stepIndex - 1 ? 'bg-electric-400' : 'bg-surface-600'
              }`}
            />
          ))}
        </div>
      )}
      {renderStep()}
    </div>
  );
}