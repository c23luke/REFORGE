export interface Exercise {
  id: string;
  name: string;
  movementPattern: string;
  equipment: string[];
  unilateral: boolean;
  targetMuscles: string[];
  category: 'compound' | 'isolation' | 'accessory';
}

export const exercises: Exercise[] = [
  // Vertical Push
  { id: 'overhead-press', name: 'Overhead Press', movementPattern: 'vertical_push', equipment: ['barbell', 'dumbbells'], unilateral: false, targetMuscles: ['shoulders', 'triceps'], category: 'compound' },
  { id: 'dumbbell-shoulder-press', name: 'Dumbbell Shoulder Press', movementPattern: 'vertical_push', equipment: ['dumbbells'], unilateral: false, targetMuscles: ['shoulders', 'triceps'], category: 'compound' },
  { id: 'arnold-press', name: 'Arnold Press', movementPattern: 'vertical_push', equipment: ['dumbbells'], unilateral: false, targetMuscles: ['shoulders'], category: 'compound' },

  // Vertical Pull
  { id: 'pull-up', name: 'Pull-Up', movementPattern: 'vertical_pull', equipment: ['bodyweight'], unilateral: false, targetMuscles: ['lats', 'biceps', 'back'], category: 'compound' },
  { id: 'lat-pulldown', name: 'Lat Pulldown', movementPattern: 'vertical_pull', equipment: ['cables'], unilateral: false, targetMuscles: ['lats', 'biceps', 'back'], category: 'compound' },

  // Horizontal Push
  { id: 'bench-press', name: 'Bench Press', movementPattern: 'horizontal_push', equipment: ['barbell'], unilateral: false, targetMuscles: ['chest', 'triceps', 'shoulders'], category: 'compound' },
  { id: 'dumbbell-bench-press', name: 'Dumbbell Bench Press', movementPattern: 'horizontal_push', equipment: ['dumbbells'], unilateral: false, targetMuscles: ['chest', 'triceps'], category: 'compound' },
  { id: 'incline-bench-press', name: 'Incline Bench Press', movementPattern: 'horizontal_push', equipment: ['barbell', 'dumbbells'], unilateral: false, targetMuscles: ['chest', 'shoulders'], category: 'compound' },
  { id: 'push-up', name: 'Push-Up', movementPattern: 'horizontal_push', equipment: ['bodyweight'], unilateral: false, targetMuscles: ['chest', 'triceps', 'shoulders'], category: 'compound' },

  // Horizontal Pull
  { id: 'barbell-row', name: 'Barbell Row', movementPattern: 'horizontal_pull', equipment: ['barbell'], unilateral: false, targetMuscles: ['back', 'biceps'], category: 'compound' },
  { id: 'dumbbell-row', name: 'Dumbbell Row', movementPattern: 'horizontal_pull', equipment: ['dumbbells'], unilateral: true, targetMuscles: ['back', 'biceps'], category: 'compound' },
  { id: 'seated-cable-row', name: 'Seated Cable Row', movementPattern: 'horizontal_pull', equipment: ['cables'], unilateral: false, targetMuscles: ['back', 'biceps'], category: 'compound' },
  { id: 'face-pull', name: 'Face Pull', movementPattern: 'horizontal_pull', equipment: ['cables', 'bands'], unilateral: false, targetMuscles: ['rear delts', 'upper back'], category: 'accessory' },

  // Squat
  { id: 'barbell-squat', name: 'Barbell Squat', movementPattern: 'squat', equipment: ['barbell'], unilateral: false, targetMuscles: ['quads', 'glutes', 'core'], category: 'compound' },
  { id: 'goblet-squat', name: 'Goblet Squat', movementPattern: 'squat', equipment: ['dumbbells', 'kettlebells'], unilateral: false, targetMuscles: ['quads', 'glutes', 'core'], category: 'compound' },
  { id: 'leg-press', name: 'Leg Press', movementPattern: 'squat', equipment: ['machines'], unilateral: false, targetMuscles: ['quads', 'glutes'], category: 'compound' },
  { id: 'bulgarian-split-squat', name: 'Bulgarian Split Squat', movementPattern: 'squat', equipment: ['dumbbells', 'bodyweight'], unilateral: true, targetMuscles: ['quads', 'glutes'], category: 'compound' },

  // Hinge
  { id: 'deadlift', name: 'Deadlift', movementPattern: 'hinge', equipment: ['barbell'], unilateral: false, targetMuscles: ['hamstrings', 'glutes', 'back'], category: 'compound' },
  { id: 'romanian-deadlift', name: 'Romanian Deadlift', movementPattern: 'hinge', equipment: ['barbell', 'dumbbells'], unilateral: false, targetMuscles: ['hamstrings', 'glutes'], category: 'compound' },
  { id: 'hip-thrust', name: 'Hip Thrust', movementPattern: 'hinge', equipment: ['barbell'], unilateral: false, targetMuscles: ['glutes'], category: 'compound' },
  { id: 'good-morning', name: 'Good Morning', movementPattern: 'hinge', equipment: ['barbell'], unilateral: false, targetMuscles: ['hamstrings', 'lower back'], category: 'accessory' },

  // Lunge
  { id: 'walking-lunge', name: 'Walking Lunge', movementPattern: 'lunge', equipment: ['dumbbells', 'bodyweight'], unilateral: true, targetMuscles: ['quads', 'glutes'], category: 'compound' },
  { id: 'reverse-lunge', name: 'Reverse Lunge', movementPattern: 'lunge', equipment: ['dumbbells', 'bodyweight'], unilateral: true, targetMuscles: ['quads', 'glutes'], category: 'compound' },
  { id: 'lateral-lunge', name: 'Lateral Lunge', movementPattern: 'lunge', equipment: ['dumbbells', 'bodyweight'], unilateral: true, targetMuscles: ['adductors', 'quads', 'glutes'], category: 'compound' },

  // Core
  { id: 'plank', name: 'Plank', movementPattern: 'core', equipment: ['bodyweight'], unilateral: false, targetMuscles: ['core'], category: 'isolation' },
  { id: 'hanging-leg-raise', name: 'Hanging Leg Raise', movementPattern: 'core', equipment: ['bodyweight'], unilateral: false, targetMuscles: ['core', 'hip flexors'], category: 'isolation' },
  { id: 'cable-woodchop', name: 'Cable Woodchop', movementPattern: 'core', equipment: ['cables'], unilateral: false, targetMuscles: ['core', 'obliques'], category: 'isolation' },
  { id: 'pallof-press', name: 'Pallof Press', movementPattern: 'core', equipment: ['cables', 'bands'], unilateral: false, targetMuscles: ['core', 'obliques'], category: 'isolation' },

  // Carry
  { id: 'farmers-carry', name: "Farmer's Carry", movementPattern: 'carry', equipment: ['dumbbells', 'kettlebells'], unilateral: false, targetMuscles: ['core', 'forearms', 'traps'], category: 'accessory' },
  { id: 'suitcase-carry', name: 'Suitcase Carry', movementPattern: 'carry', equipment: ['dumbbells', 'kettlebells'], unilateral: true, targetMuscles: ['core', 'forearms', 'obliques'], category: 'accessory' },

  // Isolation / Accessory
  { id: 'bicep-curl', name: 'Bicep Curl', movementPattern: 'vertical_pull', equipment: ['dumbbells', 'barbell', 'cables'], unilateral: false, targetMuscles: ['biceps'], category: 'isolation' },
  { id: 'tricep-pushdown', name: 'Tricep Pushdown', movementPattern: 'vertical_push', equipment: ['cables'], unilateral: false, targetMuscles: ['triceps'], category: 'isolation' },
  { id: 'lateral-raise', name: 'Lateral Raise', movementPattern: 'vertical_push', equipment: ['dumbbells'], unilateral: false, targetMuscles: ['side delts'], category: 'isolation' },
  { id: 'calf-raise', name: 'Calf Raise', movementPattern: 'squat', equipment: ['bodyweight', 'machines'], unilateral: false, targetMuscles: ['calves'], category: 'isolation' },
];

export function getExerciseById(id: string): Exercise | undefined {
  return exercises.find(e => e.id === id);
}

export function getExercisesByPattern(pattern: string): Exercise[] {
  return exercises.filter(e => e.movementPattern === pattern);
}

export function getExercisesByEquipment(equipment: string[]): Exercise[] {
  return exercises.filter(e => e.equipment.some(eq => equipment.includes(eq)));
}