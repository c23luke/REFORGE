import { MetricCard } from '../ui/MetricCard';
import { useAppState } from '../../context/AppContext';
import { getExerciseById } from '../../data/exercises';
import { estimate1RM, getSessionPerformance } from '../../lib/progression';

export function SessionSummary() {
  const { state } = useAppState();
  const completedWorkouts = state.workouts.filter(w => w.status === 'completed');

  if (completedWorkouts.length === 0) {
    return (
      <div className="px-4 py-8">
        <MetricCard title="Session History" accent="blue">
          <p className="text-gray-500 text-sm">Complete a workout to see your session summaries here.</p>
        </MetricCard>
      </div>
    );
  }

  const latestWorkout = completedWorkouts[completedWorkouts.length - 1];

  return (
    <div className="px-4 py-8">
      <h2 className="text-xl font-bold text-white mb-4">Last Session</h2>
      <MetricCard title={latestWorkout.name} accent="emerald">
        <p className="text-xs text-gray-500 mb-3">
          {new Date(latestWorkout.date).toLocaleDateString('en-US', { weekday: 'long', month: 'short', day: 'numeric' })}
        </p>
        {latestWorkout.exercises.map((s, i) => {
          const ex = getExerciseById(s.exerciseId);
          return (
            <div key={i} className="mb-2">
              <p className="text-sm text-white font-medium">{ex?.name || s.exerciseId}</p>
              <div className="flex gap-2 text-xs text-gray-400">
                {s.sets.map((set, j) => (
                  <span key={j}>
                    {set.weight}kg × {set.reps}
                    {j < s.sets.length - 1 ? ' | ' : ''}
                  </span>
                ))}
              </div>
            </div>
          );
        })}
      </MetricCard>
    </div>
  );
}