import type { StrengthEstimate, User, Set, ExerciseSession } from '../types';

// Calculate estimated 1RM using Epley formula
export function estimate1RM(weight: number, reps: number): number {
  if (reps === 1) return weight;
  return weight * (1 + reps / 30);
}

// Calculate RPE based on reps in reserve
export function calculateRPE(repsCompleted: number, repsInReserve: number): number {
  return 10 - repsInReserve;
}

// Estimate how many reps were in reserve based on rep speed / RPE
export function estimateRIR(repsCompleted: number, rpe: number): number {
  return 10 - rpe;
}

export function calculateProgressionRate(
  estimates: StrengthEstimate[]
): number {
  if (estimates.length < 2) return 0.025; // default 2.5% per week

  const sorted = [...estimates].sort(
    (a, b) => new Date(b.lastUpdated).getTime() - new Date(a.lastUpdated).getTime()
  );

  const recent = sorted.slice(0, 4);
  const earliestMax = recent[recent.length - 1].estimatedMax;
  const latestMax = recent[0].estimatedMax;

  if (earliestMax === 0) return 0.025;
  const weeksDiff = estimateWeeksBetween(sorted[sorted.length - 1].lastUpdated, sorted[0].lastUpdated);
  if (weeksDiff === 0) return 0.025;

  return (latestMax - earliestMax) / earliestMax / weeksDiff;
}

export function predictNextMax(
  currentMax: number,
  progressionRate: number,
  weeksOut: number = 1
): number {
  return currentMax * (1 + progressionRate * weeksOut);
}

export function suggestNextWeight(
  lastSet: Set,
  targetReps: number,
  currentEstimate: StrengthEstimate | undefined
): { weight: number; reps: number; explanation: string } {
  const progressionRate = currentEstimate?.progressionRate ?? 0.025;
  const estimatedMax = currentEstimate?.estimatedMax ?? estimate1RM(lastSet.weight, lastSet.reps);

  // How many reps did they get vs target?
  const repDelta = lastSet.reps - targetReps;

  if (repDelta >= 3) {
    // Significantly overshot — increase weight
    const increase = Math.round(lastSet.weight * Math.min(progressionRate * 2, 0.1) * 2) / 2;
    const newWeight = lastSet.weight + Math.max(increase, 2.5);
    return {
      weight: roundToNearest(newWeight, 2.5),
      reps: targetReps,
      explanation: `You hit ${lastSet.reps} reps (${repDelta} over target). Increasing weight by ${(newWeight - lastSet.weight).toFixed(1)}kg.`,
    };
  }

  if (repDelta >= 1) {
    // Slightly overshot — small increase
    const increase = Math.round(lastSet.weight * progressionRate * 2) / 2;
    const newWeight = lastSet.weight + Math.max(increase, 1.25);
    return {
      weight: roundToNearest(newWeight, 1.25),
      reps: targetReps,
      explanation: `You hit ${lastSet.reps} reps. Small weight increase of ${(newWeight - lastSet.weight).toFixed(1)}kg.`,
    };
  }

  if (repDelta === 0) {
    // Hit the target — maintain or very slight increase
    if (lastSet.rpe && lastSet.rpe <= 7) {
      const increase = Math.round(lastSet.weight * progressionRate * 2) / 2;
      const newWeight = lastSet.weight + Math.max(increase, 1.25);
      return {
        weight: roundToNearest(newWeight, 1.25),
        reps: targetReps,
        explanation: `You hit ${lastSet.reps} reps at RPE ${lastSet.rpe} — you had more in the tank. Small increase.`,
      };
    }
    return {
      weight: lastSet.weight,
      reps: targetReps,
      explanation: `You hit the target cleanly. Keeping weight the same for now.`,
    };
  }

  // Under target
  if (repDelta < 0) {
    const rpeAdjustment = lastSet.rpe && lastSet.rpe >= 9 ? 0.9 : 1;
    const newWeight = roundToNearest(lastSet.weight * rpeAdjustment, 2.5);
    return {
      weight: Math.min(newWeight, lastSet.weight),
      reps: Math.max(targetReps, lastSet.reps + 1),
      explanation: `You fell ${Math.abs(repDelta)} reps short. ${
        lastSet.rpe && lastSet.rpe >= 9
          ? 'That was near failure — reducing weight slightly and aiming for higher reps.'
          : 'Missing reps means the weight is too heavy right now for the target rep range.'
      }`,
    };
  }

  return {
    weight: lastSet.weight,
    reps: targetReps,
    explanation: 'Keep the same setup for the next set.',
  };
}

export function getSessionPerformance(
  sessions: ExerciseSession[],
  targetReps: number
): {
  totalVolume: number;
  averageRPE: number;
  setsInTargetZone: number;
  totalSets: number;
  performanceScore: number;
} {
  let totalVolume = 0;
  let totalRPE = 0;
  let rpeCount = 0;
  let inZone = 0;
  let totalSets = 0;

  for (const session of sessions) {
    for (const set of session.sets) {
      totalVolume += set.weight * set.reps;
      totalSets++;
      if (set.reps >= targetReps - 2 && set.reps <= targetReps + 1) inZone++;
      if (set.rpe) {
        totalRPE += set.rpe;
        rpeCount++;
      }
    }
  }

  return {
    totalVolume,
    averageRPE: rpeCount > 0 ? totalRPE / rpeCount : 0,
    setsInTargetZone: inZone,
    totalSets,
    performanceScore: totalSets > 0 ? (inZone / totalSets) * 100 : 0,
  };
}

export function updateStrengthEstimate(
  exerciseId: string,
  sets: Set[],
  existingEstimates: StrengthEstimate[]
): StrengthEstimate {
  const bestSet = sets.reduce((best, s) =>
    estimate1RM(s.weight, s.reps) > estimate1RM(best.weight, best.reps) ? s : best
  );

  const currentMax = estimate1RM(bestSet.weight, bestSet.reps);
  const existing = existingEstimates.find(e => e.exerciseId === exerciseId);
  const now = new Date().toISOString();

  if (!existing) {
    return {
      exerciseId,
      estimatedMax: currentMax,
      lastUpdated: now,
      progressionRate: 0.025,
    };
  }

  const weeksDiff = estimateWeeksBetween(existing.lastUpdated, now);
  let progressionRate = existing.progressionRate;

  if (weeksDiff > 0) {
    const actualRate = (currentMax - existing.estimatedMax) / existing.estimatedMax / weeksDiff;
    progressionRate = actualRate > 0 ? (existing.progressionRate * 0.7 + actualRate * 0.3) : existing.progressionRate * 0.9;
  }

  return {
    exerciseId,
    estimatedMax: Math.max(currentMax, existing.estimatedMax),
    lastUpdated: now,
    progressionRate: Math.max(0.005, progressionRate),
  };
}

function estimateWeeksBetween(date1: string, date2: string): number {
  const d1 = new Date(date1);
  const d2 = new Date(date2);
  return Math.max(1, Math.round(Math.abs(d2.getTime() - d1.getTime()) / (7 * 24 * 60 * 60 * 1000)));
}

function roundToNearest(value: number, nearest: number): number {
  return Math.round(value / nearest) * nearest;
}