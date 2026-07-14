import { useAppState } from '../../context/AppContext';
import type { TrainingExperience } from '../../types';

interface ExperienceStepProps {
  onNext: () => void;
}

const levels: { value: TrainingExperience; label: string; desc: string }[] = [
  { value: 'beginner', label: 'Beginner', desc: 'Less than 1 year of consistent training' },
  { value: 'intermediate', label: 'Intermediate', desc: '1-3 years of consistent training' },
  { value: 'advanced', label: 'Advanced', desc: '3+ years with solid technique on main lifts' },
];

export function ExperienceStep({ onNext }: ExperienceStepProps) {
  const { state, dispatch } = useAppState();
  const selected = state.user?.trainingExperience;

  const handleSelect = (value: TrainingExperience) => {
    dispatch({ type: 'UPDATE_USER', payload: { trainingExperience: value } });
  };

  return (
    <div className="px-4 py-8">
      <h2 className="text-2xl font-bold text-white mb-2">Training Experience</h2>
      <p className="text-gray-500 text-sm mb-6">This helps me calibrate your starting weights and progression rate.</p>

      <div className="space-y-3">
        {levels.map(l => (
          <button
            key={l.value}
            onClick={() => handleSelect(l.value)}
            className={`w-full text-left p-4 rounded-xl border transition-colors ${
              selected === l.value
                ? 'border-electric-500 bg-electric-500/10'
                : 'border-surface-700 bg-surface-800 hover:border-surface-600'
            }`}
          >
            <div className="text-white font-medium">{l.label}</div>
            <div className="text-gray-500 text-sm mt-0.5">{l.desc}</div>
          </button>
        ))}
      </div>

      <button
        onClick={onNext}
        disabled={!selected}
        className="w-full mt-8 bg-electric-500 hover:bg-electric-400 disabled:bg-surface-600 disabled:text-gray-500 text-white font-medium py-3 rounded-xl transition-colors"
      >
        Continue
      </button>
    </div>
  );
}