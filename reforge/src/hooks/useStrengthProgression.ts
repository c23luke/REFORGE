import { useMemo } from 'react';
import type { StrengthEstimate, ExerciseSession, Workout } from '../types';
import { updateStrengthEstimate } from '../lib/progression';

export function useStrengthProgression(
  workouts: Workout[],
  existingEstimates: StrengthEstimate[]
): StrengthEstimate[] {
  return useMemo(() => {
    const estimates = [...existingEstimates];
    const exerciseIds = new Set<string>();

    for (const workout of workouts) {
      if (workout.status !== 'completed') continue;
      for (const session of workout.exercises) {
        if (exerciseIds.has(session.exerciseId)) continue;
        if (session.sets.length === 0) continue;
        exerciseIds.add(session.exerciseId);

        const updated = updateStrengthEstimate(
          session.exerciseId,
          session.sets,
          estimates
        );

        const idx = estimates.findIndex(e => e.exerciseId === session.exerciseId);
        if (idx >= 0) {
          estimates[idx] = updated;
        } else {
          estimates.push(updated);
        }
      }
    }

    return estimates;
  }, [workouts, existingEstimates]);
}