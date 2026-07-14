import type { BodyMetric, BodyRecompScore, RecompScoreComponent, NutritionLog, Workout } from '../types';

interface RecompInput {
  bodyMetrics: BodyMetric[];
  nutritionLogs: NutritionLog[];
  workouts: Workout[];
  recentDays: number;
}

export function calculateBodyRecompScore(input: RecompInput): BodyRecompScore {
  const { bodyMetrics, nutritionLogs, workouts, recentDays } = input;

  // 1. Waist trend score (0-100) — highest weight in recomp assessment
  const waistScore = calculateWaistTrendScore(bodyMetrics, recentDays);

  // 2. Strength trend score (0-100)
  const strengthScore = calculateStrengthTrendScore(workouts, recentDays);

  // 3. Weight stability score (0-100) — weight should be stable or slightly decreasing
  const weightScore = calculateWeightStabilityScore(bodyMetrics, recentDays);

  // 4. Workout consistency (0-100)
  const consistencyScore = calculateConsistencyScore(workouts, recentDays);

  // 5. Protein adherence (0-100)
  const proteinScore = calculateProteinScore(nutritionLogs, recentDays);

  // 6. Recovery indicator (0-100) — based on training frequency and volume changes
  const recoveryScore = calculateRecoveryScore(workouts, recentDays);

  // Weights for composite
  const components: RecompScoreComponent[] = [
    { name: 'Waist Trend', value: waistScore, weight: 0.30 },
    { name: 'Strength Trend', value: strengthScore, weight: 0.20 },
    { name: 'Weight Stability', value: weightScore, weight: 0.15 },
    { name: 'Workout Consistency', value: consistencyScore, weight: 0.15 },
    { name: 'Protein Adherence', value: proteinScore, weight: 0.10 },
    { name: 'Recovery', value: recoveryScore, weight: 0.10 },
  ];

  const totalWeight = components.reduce((sum, c) => sum + c.weight, 0);
  const score = Math.round(
    components.reduce((sum, c) => sum + c.value * c.weight, 0) / totalWeight
  );

  return {
    date: new Date().toISOString().split('T')[0],
    score: Math.min(100, Math.max(0, score)),
    components,
  };
}

function calculateWaistTrendScore(metrics: BodyMetric[], days: number): number {
  const recent = metrics
    .filter(m => m.waist !== undefined)
    .sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime())
    .slice(-Math.min(metrics.length, 10));

  if (recent.length < 2) return 50;

  const first = recent[0].waist!;
  const last = recent[recent.length - 1].waist!;
  const change = last - first;

  // Decreasing waist = good
  if (change <= 0) {
    const improvement = Math.abs(change);
    return Math.min(100, 65 + improvement * 20);
  }

  // Increasing waist = bad
  return Math.max(0, 50 - change * 15);
}

function calculateStrengthTrendScore(workouts: Workout[], days: number): number {
  const recent = workouts
    .filter(w => w.status === 'completed')
    .sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime())
    .slice(-10);

  if (recent.length < 2) return 50;

  // Compare average weight per set in recent vs older workouts
  const half = Math.floor(recent.length / 2);
  const older = recent.slice(0, half);
  const newer = recent.slice(half);

  const olderAvgVol = older.reduce((sum, w) => {
    const vol = w.exercises.reduce((s, e) => s + e.sets.reduce((ss, set) => ss + set.weight * set.reps, 0), 0);
    return sum + vol;
  }, 0) / older.length;

  const newerAvgVol = newer.reduce((sum, w) => {
    const vol = w.exercises.reduce((s, e) => s + e.sets.reduce((ss, set) => ss + set.weight * set.reps, 0), 0);
    return sum + vol;
  }, 0) / newer.length;

  if (olderAvgVol === 0) return 50;

  const change = (newerAvgVol - olderAvgVol) / olderAvgVol;

  // Positive = strength improving
  if (change > 0) {
    return Math.min(100, 60 + change * 100);
  }
  return Math.max(0, 50 + change * 100);
}

function calculateWeightStabilityScore(metrics: BodyMetric[], days: number): number {
  const recent = metrics
    .sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime())
    .slice(-Math.min(metrics.length, 14));

  if (recent.length < 3) return 50;

  const weights = recent.map(m => m.weight);
  const avg = weights.reduce((a, b) => a + b, 0) / weights.length;
  const variance = weights.reduce((sum, w) => sum + Math.pow(w - avg, 2), 0) / weights.length;
  const stdDev = Math.sqrt(variance);

  // For recomp: low variance = stable weight = good
  const weightPct = stdDev / avg;

  if (weightPct < 0.005) return 90;
  if (weightPct < 0.01) return 75;
  if (weightPct < 0.02) return 55;
  if (weightPct < 0.03) return 35;
  return 20;
}

function calculateConsistencyScore(workouts: Workout[], days: number): number {
  if (workouts.length === 0) return 0;

  const sorted = [...workouts].sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
  const recent = sorted.slice(0, Math.min(sorted.length, 10));

  const completed = recent.filter(w => w.status === 'completed').length;
  const ratio = completed / Math.max(recent.length, 1);

  return Math.round(ratio * 100);
}

function calculateProteinScore(logs: NutritionLog[], days: number): number {
  const recent = logs.slice(-Math.min(logs.length, 14));
  if (recent.length === 0) return 0;

  // We'll use a target of 160g as default (ideal is 1.6-2.2g per kg)
  const avgProtein = recent.reduce((sum, l) => sum + l.protein, 0) / recent.length;
  const targetProtein = 160;
  const ratio = Math.min(1, avgProtein / targetProtein);

  return Math.round(ratio * 100);
}

function calculateRecoveryScore(workouts: Workout[], days: number): number {
  const sorted = [...workouts]
    .filter(w => w.status === 'completed')
    .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());

  if (sorted.length < 2) return 75;

  // Check if volume is consistent (large drops = poor recovery)
  const recentVols = sorted.slice(0, 5).map(w =>
    w.exercises.reduce((s, e) => s + e.sets.reduce((ss, set) => ss + set.weight * set.reps, 0), 0)
  );

  if (recentVols.length < 2) return 75;

  const volChanges: number[] = [];
  for (let i = 1; i < recentVols.length; i++) {
    if (recentVols[i - 1] > 0) {
      volChanges.push((recentVols[i] - recentVols[i - 1]) / recentVols[i - 1]);
    }
  }

  const avgChange = volChanges.reduce((a, b) => a + b, 0) / volChanges.length;

  // Slight increase is ideal, anything > 10% drop is concerning
  if (avgChange > -0.05) return 85;
  if (avgChange > -0.1) return 65;
  if (avgChange > -0.2) return 40;
  return 20;
}