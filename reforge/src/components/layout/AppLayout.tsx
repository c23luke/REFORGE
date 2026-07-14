import { Outlet, Navigate } from 'react-router-dom';
import { NavBar } from './NavBar';
import { useAppState } from '../../context/AppContext';

export function AppLayout() {
  const { state } = useAppState();

  if (!state.user || !state.user.onboardingComplete) {
    return <Navigate to="/onboarding" replace />;
  }

  return (
    <div className="min-h-screen bg-surface-900">
      <div className="max-w-lg mx-auto px-4 pt-4 pb-20">
        <Outlet />
      </div>
      <NavBar />
    </div>
  );
}