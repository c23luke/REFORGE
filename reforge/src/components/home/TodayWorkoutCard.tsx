import { Link } from 'react-router-dom';
import { MetricCard } from '../ui/MetricCard';
import { useAppState } from '../../context/AppContext';
import type { Workout } from '../../types';

export function TodayWorkoutCard() {
  const { state, dispatch } = useAppState();
  const today = new Date().toISOString().split('T')[0];
  const todaysWorkout = state.workouts.find(w => w.date === today);

  const handleCreateWorkout = () => {
    const { user } = state;
    if (!user) return;

    const workoutName = `${user.preferredSplit === 'full_body' ? 'Full Body' : user.preferredSplit === 'upper_lower' ? 'Upper/Lower' : user.preferredSplit === 'push_pull_legs' ? 'Push/Pull/Legs' : 'Split'} Training`;

    // Count completed workouts to determine split rotation
    const completedCount = state.workouts.filter(w => w.status === 'completed').length;

    const workout: Workout = {
      id: `w-${Date.now()}`,
      date: today,
      name: `${workoutName} ${((completedCount % 4) + 1)}`,
      exercises: [],
      status: 'scheduled',
      createdAt: new Date().toISOString(),
    };

    dispatch({ type: 'ADD_WORKOUT', payload: workout });
    dispatch({ type: 'SET_CURRENT_WORKOUT', payload: workout.id });
  };

  return (
    <MetricCard title="Today's Workout" accent="emerald">
      {todaysWorkout ? (
        <div>
          <div className="flex items-center justify-between mb-3">
            <div>
              <p className="text-white font-medium">{todaysWorkout.name}</p>
              <p className="text-xs text-gray-500">{todaysWorkout.exercises.length} exercises</p>
            </div>
            <span className={`text-xs px-2 py-1 rounded-full ${
              todaysWorkout.status === 'completed' ? 'bg-emerald-500/20 text-emerald-400' :
              todaysWorkout.status === 'in_progress' ? 'bg-electric-500/20 text-electric-400' :
              todaysWorkout.status === 'scheduled' ? 'bg-amber-500/20 text-amber-400' :
              'bg-surface-600 text-gray-400'
            }`}>
              {todaysWorkout.status.replace('_', ' ')}
            </span>
          </div>
          {todaysWorkout.status !== 'completed' && (
            <Link
              to="/training"
              className="block w-full text-center bg-electric-500 hover:bg-electric-400 text-white text-sm font-medium py-2 rounded-lg transition-colors"
            >
              Start Workout
            </Link>
          )}
        </div>
      ) : (
        <div>
          <p className="text-gray-400 text-sm mb-3">No workout scheduled for today.</p>
          <button
            onClick={handleCreateWorkout}
            className="w-full bg-emerald-500 hover:bg-emerald-400 text-white text-sm font-medium py-2 rounded-lg transition-colors"
          >
            Create Workout
          </button>
        </div>
      )}
    </MetricCard>
  );
}