import { useState } from 'react';
import { MetricCard } from '../ui/MetricCard';
import { useAppState } from '../../context/AppContext';

export function MorningWeightCard() {
  const { state, dispatch } = useAppState();
  const today = new Date().toISOString().split('T')[0];
  const alreadyWeighed = state.bodyMetrics.some(m => m.date === today);
  const [weight, setWeight] = useState(state.user?.weight ?? 0);
  const [waist, setWaist] = useState<number | undefined>();
  const [saved, setSaved] = useState(alreadyWeighed);

  const latestMetric = [...state.bodyMetrics].sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())[0];

  const handleSave = () => {
    dispatch({
      type: 'ADD_BODY_METRIC',
      payload: {
        date: today,
        weight,
        waist,
      },
    });
    setSaved(true);
  };

  if (saved) return null;

  return (
    <MetricCard title="Morning Weigh-In" accent="blue">
      <div className="space-y-3">
        <div className="flex gap-3">
          <div className="flex-1">
            <label className="text-xs text-gray-500 mb-1 block">Weight (kg)</label>
            <input
              type="number"
              value={weight || ''}
              onChange={e => setWeight(Number(e.target.value))}
              className="w-full bg-surface-900 border border-surface-600 rounded-lg px-3 py-2 text-white focus:outline-none focus:border-electric-500"
              step="0.1"
            />
          </div>
          <div className="flex-1">
            <label className="text-xs text-gray-500 mb-1 block">Waist (cm)</label>
            <input
              type="number"
              value={waist ?? ''}
              onChange={e => setWaist(Number(e.target.value) || undefined)}
              className="w-full bg-surface-900 border border-surface-600 rounded-lg px-3 py-2 text-white focus:outline-none focus:border-electric-500"
              step="0.5"
            />
          </div>
        </div>
        {latestMetric && (
          <div className="text-xs text-gray-500">
            Last: {latestMetric.weight}kg{latestMetric.waist ? ` / ${latestMetric.waist}cm` : ''}
          </div>
        )}
        <button
          onClick={handleSave}
          className="w-full bg-electric-500 hover:bg-electric-400 text-white text-sm font-medium py-2 rounded-lg transition-colors"
        >
          Log Weight
        </button>
      </div>
    </MetricCard>
  );
}