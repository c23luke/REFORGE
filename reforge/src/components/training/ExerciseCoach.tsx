import { MetricCard } from '../ui/MetricCard';
import type { ExerciseSession } from '../../types';
import { getExerciseById } from '../../data/exercises';
import { suggestNextWeight } from '../../lib/progression';

interface ExerciseCoachProps {
  session: ExerciseSession;
  onCoaching?: (message: string) => void;
}

export function ExerciseCoach({ session, onCoaching }: ExerciseCoachProps) {
  const exercise = getExerciseById(session.exerciseId);
  const lastSet = session.sets[session.sets.length - 1];

  if (!lastSet) {
    return (
      <MetricCard title={exercise?.name || 'Exercise'} accent="blue">
        <p className="text-sm text-gray-400">
          Target: {session.targetWeight}kg × {session.targetReps} reps for the first set.
          Use the suggested weight as a starting point and adjust based on feel.
        </p>
      </MetricCard>
    );
  }

  const coaching = suggestNextWeight(lastSet, session.targetReps, undefined);

  return (
    <MetricCard title={`Coach: ${exercise?.name || session.exerciseId}`} accent="blue">
      <p className="text-sm text-gray-200">{coaching.explanation}</p>
      <div className="mt-2 text-xs text-gray-500">
        Next suggestion: {coaching.weight}kg × {coaching.reps} reps
      </div>
    </MetricCard>
  );
}