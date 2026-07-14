import type { User, Sex } from '../types';

interface CalibrationResult {
  exerciseId: string;
  estimatedWeight: number;
  confidence: 'low' | 'medium' | 'high';
}

interface BodyWeightRatios {
  [key: string]: {
    beginner: { male: number; female: number };
    intermediate: { male: number; female: number };
    advanced: { male: number; female: number };
  };
}

// Strength standards as multiples of body weight by experience and sex
const bodyWeightRatios: BodyWeightRatios = {
  'barbell-squat': {
    beginner: { male: 0.8, female: 0.6 },
    intermediate: { male: 1.2, female: 0.9 },
    advanced: { male: 1.6, female: 1.2 },
  },
  'deadlift': {
    beginner: { male: 1.0, female: 0.7 },
    intermediate: { male: 1.5, female: 1.1 },
    advanced: { male: 2.0, female: 1.5 },
  },
  'bench-press': {
    beginner: { male: 0.6, female: 0.4 },
    intermediate: { male: 1.0, female: 0.6 },
    advanced: { male: 1.3, female: 0.85 },
  },
  'barbell-row': {
    beginner: { male: 0.5, female: 0.35 },
    intermediate: { male: 0.8, female: 0.55 },
    advanced: { male: 1.1, female: 0.75 },
  },
  'overhead-press': {
    beginner: { male: 0.4, female: 0.3 },
    intermediate: { male: 0.6, female: 0.45 },
    advanced: { male: 0.8, female: 0.6 },
  },
  'pull-up': {
    beginner: { male: 0.8, female: 0.5 },
    intermediate: { male: 1.0, female: 0.7 },
    advanced: { male: 1.2, female: 0.85 },
  },
};

// Dumbbell versions get ~80% of barbell weight
const dumbbellMultiplier = 0.8;

// Secondary exercises get a fraction of primary
const accessoryMultipliers: Record<string, number> = {
  'goblet-squat': 0.5,
  'leg-press': 2.0, // leg press is usually higher than bodyweight
  'romanian-deadlift': 0.6,
  'hip-thrust': 0.8,
  'dumbbell-bench-press': 0.5,
  'incline-bench-press': 0.7,
  'dumbbell-shoulder-press': 0.35,
  'dumbbell-row': 0.4,
  'walking-lunge': 0.25,
  'bulgarian-split-squat': 0.25,
  'lat-pulldown': 0.7,
  'seated-cable-row': 0.5,
};

export function estimateCalibrationWeight(
  exerciseId: string,
  user: User
): number {
  // Check if we have body weight ratio data
  if (bodyWeightRatios[exerciseId]) {
    const ratio = bodyWeightRatios[exerciseId][user.trainingExperience][user.sex];
    return roundToPlate(user.weight * ratio);
  }

  // Check accessory multipliers
  if (accessoryMultipliers[exerciseId]) {
    // Find the closest parent movement pattern exercise
    const parentRatio = findParentRatio(exerciseId, user);
    return roundToPlate(user.weight * parentRatio * accessoryMultipliers[exerciseId]);
  }

  // Fallback: base on body weight and sex
  const baseRatio = user.sex === 'male' ? 0.5 : 0.35;
  const experienceMultiplier = getExperienceMultiplier(user.trainingExperience);
  return roundToPlate(user.weight * baseRatio * experienceMultiplier);
}

export function estimateCalibrationSet(
  exerciseId: string,
  user: User,
  setNumber: number // 1-3, for warmup ramp
): { weight: number; reps: number } {
  const estimatedWorkingWeight = estimateCalibrationWeight(exerciseId, user);

  if (setNumber === 1) {
    return {
      weight: roundToPlate(estimatedWorkingWeight * 0.5),
      reps: 8,
    };
  }
  if (setNumber === 2) {
    return {
      weight: roundToPlate(estimatedWorkingWeight * 0.75),
      reps: 5,
    };
  }
  return {
    weight: roundToPlate(estimatedWorkingWeight),
    reps: 5,
  };
}

export function calibrateFromResults(
  results: { exerciseId: string; bestSet: { weight: number; reps: number } }[],
  user: User
): CalibrationResult[] {
  return results.map(r => {
    const estimated = estimateCalibrationWeight(r.exerciseId, user);
    const actual = r.bestSet.weight;
    const ratio = actual / estimated;

    let confidence: 'low' | 'medium' | 'high' = 'low';
    if (ratio > 0.7 && ratio < 1.3) confidence = 'high';
    else if (ratio > 0.5 && ratio < 1.5) confidence = 'medium';

    return {
      exerciseId: r.exerciseId,
      estimatedWeight: actual,
      confidence,
    };
  });
}

export function estimateCalibrationExercises(user: User): string[] {
  // Select representative exercises from each major pattern
  const compoundExercises: string[] = [
    'barbell-squat',
    'bench-press',
    'barbell-row',
    'overhead-press',
    'deadlift',
  ];

  // Filter based on equipment availability
  const hasBarbell = user.equipment.includes('barbell');
  const hasDumbbells = user.equipment.includes('dumbbells');

  if (!hasBarbell) {
    return [
      'goblet-squat',
      'dumbbell-bench-press',
      'dumbbell-row',
      'dumbbell-shoulder-press',
      'romanian-deadlift',
    ];
  }

  return compoundExercises;
}

function findParentRatio(exerciseId: string, user: User): number {
  // Map exercises to their parent compound movement
  const parentMap: Record<string, string> = {
    'goblet-squat': 'barbell-squat',
    'leg-press': 'barbell-squat',
    'romanian-deadlift': 'deadlift',
    'hip-thrust': 'deadlift',
    'dumbbell-bench-press': 'bench-press',
    'incline-bench-press': 'bench-press',
    'dumbbell-shoulder-press': 'overhead-press',
    'dumbbell-row': 'barbell-row',
    'walking-lunge': 'barbell-squat',
    'bulgarian-split-squat': 'barbell-squat',
    'lat-pulldown': 'pull-up',
    'seated-cable-row': 'barbell-row',
  };

  const parent = parentMap[exerciseId];
  if (parent && bodyWeightRatios[parent]) {
    return bodyWeightRatios[parent][user.trainingExperience][user.sex];
  }
  return 0.5;
}

function getExperienceMultiplier(experience: string): number {
  switch (experience) {
    case 'beginner': return 0.8;
    case 'intermediate': return 1.0;
    case 'advanced': return 1.2;
    default: return 1.0;
  }
}

function roundToPlate(weight: number): number {
  return Math.round(weight / 2.5) * 2.5;
}