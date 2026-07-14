import { useMemo } from 'react';
import type { BodyRecompScore, BodyMetric, NutritionLog, Workout } from '../types';
import { calculateBodyRecompScore } from '../lib/recompScore';

export function useBodyRecompScore(
  bodyMetrics: BodyMetric[],
  nutritionLogs: NutritionLog[],
  workouts: Workout[],
  existingScores: BodyRecompScore[]
): BodyRecompScore | null {
  return useMemo(() => {
    if (bodyMetrics.length === 0) return null;

    const today = new Date().toISOString().split('T')[0];
    const existingToday = existingScores.find(s => s.date === today);
    if (existingToday) return existingToday;

    return calculateBodyRecompScore({
      bodyMetrics,
      nutritionLogs,
      workouts,
      recentDays: 30,
    });
  }, [bodyMetrics, nutritionLogs, workouts, existingScores]);
}