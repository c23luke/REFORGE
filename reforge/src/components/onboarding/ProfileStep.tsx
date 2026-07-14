import { useState } from 'react';
import { useAppState } from '../../context/AppContext';
import type { Sex } from '../../types';

interface ProfileStepProps {
  onNext: () => void;
}

export function ProfileStep({ onNext }: ProfileStepProps) {
  const { state, dispatch } = useAppState();
  const [name, setName] = useState(state.user?.name ?? '');
  const [age, setAge] = useState(state.user?.age ?? 25);
  const [height, setHeight] = useState(state.user?.height ?? 175);
  const [weight, setWeight] = useState(state.user?.weight ?? 75);
  const [sex, setSex] = useState<Sex>(state.user?.sex ?? 'male');

  const canProceed = name.trim().length > 0 && age > 0 && height > 0 && weight > 0;

  const handleNext = () => {
    if (!state.user) {
      dispatch({
        type: 'SET_USER',
        payload: {
          id: `user-${Date.now()}`,
          name,
          age,
          height,
          weight,
          sex,
          trainingExperience: 'beginner',
          gymType: 'commercial',
          equipment: ['dumbbells'],
          primaryGoal: 'body_recomposition',
          daysPerWeek: 4,
          preferredSplit: 'upper_lower',
          onboardingComplete: false,
          calibrationComplete: false,
        },
      });
    } else {
      dispatch({ type: 'UPDATE_USER', payload: { name, age, height, weight, sex } });
    }
    onNext();
  };

  return (
    <div className="px-4 py-8">
      <h2 className="text-2xl font-bold text-white mb-2">Your Profile</h2>
      <p className="text-gray-500 text-sm mb-6">Let's get to know you so I can calibrate your program.</p>

      <div className="space-y-4">
        <div>
          <label className="text-sm text-gray-400 mb-1 block">Name</label>
          <input
            type="text"
            value={name}
            onChange={e => setName(e.target.value)}
            className="w-full bg-surface-800 border border-surface-600 rounded-lg px-3 py-2.5 text-white focus:outline-none focus:border-electric-500"
            placeholder="Your name"
          />
        </div>

        <div>
          <label className="text-sm text-gray-400 mb-1 block">Age</label>
          <input
            type="number"
            value={age}
            onChange={e => setAge(Number(e.target.value))}
            className="w-full bg-surface-800 border border-surface-600 rounded-lg px-3 py-2.5 text-white focus:outline-none focus:border-electric-500"
            min="13"
            max="100"
          />
        </div>

        <div className="flex gap-3">
          <div className="flex-1">
            <label className="text-sm text-gray-400 mb-1 block">Height (cm)</label>
            <input
              type="number"
              value={height}
              onChange={e => setHeight(Number(e.target.value))}
              className="w-full bg-surface-800 border border-surface-600 rounded-lg px-3 py-2.5 text-white focus:outline-none focus:border-electric-500"
              min="100"
              max="250"
            />
          </div>
          <div className="flex-1">
            <label className="text-sm text-gray-400 mb-1 block">Weight (kg)</label>
            <input
              type="number"
              value={weight}
              onChange={e => setWeight(Number(e.target.value))}
              className="w-full bg-surface-800 border border-surface-600 rounded-lg px-3 py-2.5 text-white focus:outline-none focus:border-electric-500"
              min="30"
              max="300"
              step="0.1"
            />
          </div>
        </div>

        <div>
          <label className="text-sm text-gray-400 mb-2 block">Sex</label>
          <div className="flex gap-2">
            {(['male', 'female'] as Sex[]).map(s => (
              <button
                key={s}
                onClick={() => setSex(s)}
                className={`flex-1 py-2.5 rounded-lg text-sm font-medium transition-colors ${
                  sex === s
                    ? 'bg-electric-500 text-white'
                    : 'bg-surface-800 border border-surface-600 text-gray-400 hover:border-gray-500'
                }`}
              >
                {s === 'male' ? 'Male' : 'Female'}
              </button>
            ))}
          </div>
        </div>
      </div>

      <button
        onClick={handleNext}
        disabled={!canProceed}
        className="w-full mt-8 bg-electric-500 hover:bg-electric-400 disabled:bg-surface-600 disabled:text-gray-500 text-white font-medium py-3 rounded-xl transition-colors"
      >
        Continue
      </button>
    </div>
  );
}