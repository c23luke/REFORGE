import { useAppState } from '../../context/AppContext';
import type { PrimaryGoal, WorkoutSplit } from '../../types';

interface GoalsStepProps {
  onNext: () => void;
}

const goals: { value: PrimaryGoal; label: string; desc: string }[] = [
  { value: 'body_recomposition', label: 'Body Recomposition', desc: 'Build muscle and lose fat simultaneously' },
  { value: 'strength', label: 'Strength', desc: 'Maximize your strength on the main lifts' },
  { value: 'muscle_gain', label: 'Muscle Gain', desc: 'Focus on hypertrophy and muscle growth' },
  { value: 'fat_loss', label: 'Fat Loss', desc: 'Prioritize fat loss while maintaining muscle' },
];

const splits: { value: WorkoutSplit; label: string; desc: string }[] = [
  { value: 'full_body', label: 'Full Body', desc: '3x/week, train everything each session' },
  { value: 'upper_lower', label: 'Upper/Lower', desc: '4x/week, split upper and lower body' },
  { value: 'push_pull_legs', label: 'Push/Pull/Legs', desc: '3-6x/week, classic bodybuilding split' },
  { value: 'bro_split', label: 'Bro Split', desc: '5-6x/week, one muscle group per day' },
];

const dayOptions = [2, 3, 4, 5, 6];

export function GoalsStep({ onNext }: GoalsStepProps) {
  const { state, dispatch } = useAppState();
  const goal = state.user?.primaryGoal;
  const split = state.user?.preferredSplit;
  const days = state.user?.daysPerWeek;

  const canProceed = goal && split && days;

  return (
    <div className="px-4 py-8">
      <h2 className="text-2xl font-bold text-white mb-2">Your Goals</h2>
      <p className="text-gray-500 text-sm mb-6">Let's define what you're working toward.</p>

      <div className="mb-6">
        <label className="text-sm text-gray-400 mb-2 block">Primary Goal</label>
        <div className="space-y-2">
          {goals.map(g => (
            <button
              key={g.value}
              onClick={() => dispatch({ type: 'UPDATE_USER', payload: { primaryGoal: g.value } })}
              className={`w-full text-left p-3 rounded-xl border transition-colors ${
                goal === g.value
                  ? 'border-electric-500 bg-electric-500/10'
                  : 'border-surface-700 bg-surface-800 hover:border-surface-600'
              }`}
            >
              <div className="text-white font-medium text-sm">{g.label}</div>
              <div className="text-gray-500 text-xs mt-0.5">{g.desc}</div>
            </button>
          ))}
        </div>
      </div>

      <div className="mb-6">
        <label className="text-sm text-gray-400 mb-2 block">Workout Split</label>
        <div className="space-y-2">
          {splits.map(s => (
            <button
              key={s.value}
              onClick={() => dispatch({ type: 'UPDATE_USER', payload: { preferredSplit: s.value } })}
              className={`w-full text-left p-3 rounded-xl border transition-colors ${
                split === s.value
                  ? 'border-electric-500 bg-electric-500/10'
                  : 'border-surface-700 bg-surface-800 hover:border-surface-600'
              }`}
            >
              <div className="text-white font-medium text-sm">{s.label}</div>
              <div className="text-gray-500 text-xs mt-0.5">{s.desc}</div>
            </button>
          ))}
        </div>
      </div>

      <div className="mb-6">
        <label className="text-sm text-gray-400 mb-2 block">Days Per Week</label>
        <div className="flex gap-2">
          {dayOptions.map(d => (
            <button
              key={d}
              onClick={() => dispatch({ type: 'UPDATE_USER', payload: { daysPerWeek: d } })}
              className={`flex-1 py-2.5 rounded-lg text-sm font-medium transition-colors ${
                days === d
                  ? 'bg-electric-500 text-white'
                  : 'bg-surface-800 border border-surface-600 text-gray-400 hover:border-gray-500'
              }`}
            >
              {d}
            </button>
          ))}
        </div>
      </div>

      <button
        onClick={onNext}
        disabled={!canProceed}
        className="w-full mt-2 bg-electric-500 hover:bg-electric-400 disabled:bg-surface-600 disabled:text-gray-500 text-white font-medium py-3 rounded-xl transition-colors"
      >
        Continue
      </button>
    </div>
  );
}