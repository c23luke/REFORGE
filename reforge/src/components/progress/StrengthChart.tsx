import { LineChart, Line, XAxis, YAxis, ResponsiveContainer, Tooltip } from 'recharts';
import type { Workout, StrengthEstimate } from '../../types';
import { getExerciseById } from '../../data/exercises';
import { estimate1RM } from '../../lib/progression';
import { useMemo } from 'react';

interface StrengthChartProps {
  workouts: Workout[];
  estimates: StrengthEstimate[];
}

export function StrengthChart({ workouts, estimates }: StrengthChartProps) {
  const chartData = useMemo(() => {
    const completed = workouts
      .filter(w => w.status === 'completed')
      .sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime());

    if (completed.length < 2) return [];

    // Show estimated 1RM trends for compound lifts
    const compoundExercises = ['bench-press', 'barbell-squat', 'deadlift', 'overhead-press', 'barbell-row'];
    const tracked = estimates.filter(e => compoundExercises.includes(e.exerciseId));

    return tracked.map(est => {
      const ex = getExerciseById(est.exerciseId);
      return {
        name: ex?.name || est.exerciseId,
        max: Math.round(est.estimatedMax),
        rate: (est.progressionRate * 100).toFixed(1),
      };
    });
  }, [workouts, estimates]);

  if (chartData.length === 0) {
    return <p className="text-gray-500 text-sm">Complete workouts to see strength trends.</p>;
  }

  return (
    <div className="space-y-2">
      {chartData.map(ex => (
        <div key={ex.name} className="flex items-center justify-between bg-surface-800 rounded-lg p-3">
          <div>
            <p className="text-sm text-white font-medium">{ex.name}</p>
            <p className="text-xs text-gray-500">Progression: {ex.rate}%/week</p>
          </div>
          <div className="text-right">
            <p className="text-lg font-bold text-electric-400">{ex.max}kg</p>
            <p className="text-xs text-gray-500">est. 1RM</p>
          </div>
        </div>
      ))}
    </div>
  );
}