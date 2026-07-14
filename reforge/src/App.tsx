import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { AppProvider } from './context/AppContext';
import { AppLayout } from './components/layout/AppLayout';
import { OnboardingFlow } from './components/onboarding/OnboardingFlow';
import { CalibrationWorkout } from './components/onboarding/CalibrationWorkout';
import { HomeDashboard } from './components/home/HomeDashboard';
import { TrainingSession } from './components/training/TrainingSession';
import { ProteinTracker } from './components/nutrition/ProteinTracker';
import { ProgressDashboard } from './components/progress/ProgressDashboard';

function App() {
  return (
    <BrowserRouter>
      <AppProvider>
        <Routes>
          {/* Onboarding routes — no nav bar */}
          <Route path="/onboarding" element={<OnboardingFlow />} />
          <Route path="/onboarding/calibration" element={<CalibrationWorkout />} />

          {/* App routes — with nav bar */}
          <Route element={<AppLayout />}>
            <Route path="/" element={<HomeDashboard />} />
            <Route path="/training" element={<TrainingSession />} />
            <Route path="/nutrition" element={<ProteinTracker />} />
            <Route path="/progress" element={<ProgressDashboard />} />
          </Route>
        </Routes>
      </AppProvider>
    </BrowserRouter>
  );
}

export default App;