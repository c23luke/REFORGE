import { useState } from 'react';

interface SetInputProps {
  setNumber: number;
  defaultWeight?: number;
  defaultReps?: number;
  defaultRpe?: number;
  onSave: (weight: number, reps: number, rpe: number | undefined) => void;
  coaching?: string;
}

export function SetInput({ setNumber, defaultWeight = 0, defaultReps = 0, defaultRpe, onSave, coaching }: SetInputProps) {
  const [weight, setWeight] = useState(defaultWeight);
  const [reps, setReps] = useState(defaultReps);
  const [rpe, setRpe] = useState(defaultRpe ?? 7);
  const [useRpe, setUseRpe] = useState(defaultRpe !== undefined);
  const [saved, setSaved] = useState(false);

  const handleSave = () => {
    onSave(weight, reps, useRpe ? rpe : undefined);
    setSaved(true);
  };

  return (
    <div className="bg-surface-800 border border-surface-700 rounded-lg p-3 space-y-2">
      <div className="text-sm font-medium text-gray-300">Set {setNumber}</div>
      {coaching && (
        <div className="text-xs text-electric-400 italic bg-surface-900 rounded p-2">{coaching}</div>
      )}
      <div className="flex gap-2 items-center">
        <div className="flex-1">
          <label className="text-xs text-gray-500">Weight (kg)</label>
          <input
            type="number"
            value={weight || ''}
            onChange={e => { setWeight(Number(e.target.value)); setSaved(false); }}
            className="w-full bg-surface-900 border border-surface-600 rounded px-2 py-1.5 text-white text-sm focus:outline-none focus:border-electric-500"
            step="0.5"
            min="0"
          />
        </div>
        <div className="flex-1">
          <label className="text-xs text-gray-500">Reps</label>
          <input
            type="number"
            value={reps || ''}
            onChange={e => { setReps(Number(e.target.value)); setSaved(false); }}
            className="w-full bg-surface-900 border border-surface-600 rounded px-2 py-1.5 text-white text-sm focus:outline-none focus:border-electric-500"
            min="0"
          />
        </div>
        <div className="flex-1">
          <label className="text-xs text-gray-500 flex items-center gap-1">
            RPE
            <input
              type="checkbox"
              checked={useRpe}
              onChange={e => setUseRpe(e.target.checked)}
              className="rounded"
            />
          </label>
          {useRpe && (
            <input
              type="number"
              value={rpe}
              onChange={e => setRpe(Number(e.target.value))}
              className="w-full bg-surface-900 border border-surface-600 rounded px-2 py-1.5 text-white text-sm focus:outline-none focus:border-electric-500"
              min="1"
              max="10"
              step="0.5"
            />
          )}
        </div>
        <button
          onClick={handleSave}
          className={`self-end px-3 py-1.5 rounded text-sm font-medium transition-colors ${
            saved ? 'bg-emerald-500 text-white' : 'bg-electric-500 text-white hover:bg-electric-400'
          }`}
        >
          {saved ? '✓' : 'Save'}
        </button>
      </div>
    </div>
  );
}