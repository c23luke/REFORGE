import { useNavigate } from 'react-router-dom';
import { useAppState } from '../../context/AppContext';

export function WelcomeStep({ onNext }: { onNext: () => void }) {
  return (
    <div className="flex flex-col items-center justify-center min-h-[80vh] text-center px-6">
      <div className="text-5xl mb-6">⚡</div>
      <h1 className="text-3xl font-bold text-white mb-3">Reforge</h1>
      <p className="text-gray-400 mb-2 text-lg">AI Body Recomposition Coach</p>
      <p className="text-gray-500 text-sm mb-8 max-w-sm">
        I'll learn your body, build your program, and coach every rep — so you can
        build muscle and lose fat at the same time.
      </p>
      <button
        onClick={onNext}
        className="bg-electric-500 hover:bg-electric-400 text-white font-medium px-8 py-3 rounded-xl transition-colors w-full max-w-xs"
      >
        Get Started
      </button>
    </div>
  );
}