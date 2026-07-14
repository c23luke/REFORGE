import { useMemo } from 'react';
import type { User, Workout, BodyMetric, NutritionLog, CoachMessage } from '../types';
import { generateWelcomeMessage, generateWeightReminder, generateWorkoutRecommendation, generateProteinReminder, generateProgressObservation } from '../lib/coach';

export function useCoach(
  user: User | null,
  workouts: Workout[],
  bodyMetrics: BodyMetric[],
  nutritionLogs: NutritionLog[],
  todayString: string
): CoachMessage[] {
  return useMemo(() => {
    if (!user) return [];

    const messages: CoachMessage[] = [];
    const todayLog = nutritionLogs.find(l => l.date === todayString);
    const todayWorkout = workouts.find(w => w.date === todayString);

    // Welcome message if first time
    if (workouts.length === 0) {
      messages.push(generateWelcomeMessage(user));
    }

    // Weight reminder
    const weighedToday = bodyMetrics.some(m => m.date === todayString);
    if (!weighedToday) {
      messages.push(generateWeightReminder());
    }

    // Workout recommendation
    if (todayWorkout && todayWorkout.status === 'scheduled') {
      messages.push(generateWorkoutRecommendation(todayWorkout, user));
    }

    // Protein reminder
    if (todayLog) {
      messages.push(generateProteinReminder(todayLog.protein, 160));
    }

    // Progress observation
    const progressMsg = generateProgressObservation(bodyMetrics);
    if (progressMsg) messages.push(progressMsg);

    return messages;
  }, [user, workouts, bodyMetrics, nutritionLogs, todayString]);
}