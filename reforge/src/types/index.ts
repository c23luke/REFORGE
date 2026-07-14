export type TrainingExperience = 'beginner' | 'intermediate' | 'advanced';
export type GymType = 'home' | 'commercial' | 'crossfit' | 'hotel';
export type Equipment = 'barbell' | 'dumbbells' | 'kettlebells' | 'cables' | 'machines' | 'bands' | 'bodyweight';
export type PrimaryGoal = 'body_recomposition' | 'strength' | 'fat_loss' | 'muscle_gain';
export type WorkoutSplit = 'full_body' | 'upper_lower' | 'push_pull_legs' | 'bro_split';
export type WorkoutStatus = 'scheduled' | 'in_progress' | 'completed' | 'missed';
export type Sex = 'male' | 'female';
export type MovementPattern = 'vertical_push' | 'vertical_pull' | 'horizontal_push' | 'horizontal_pull' | 'squat' | 'hinge' | 'lunge' | 'core' | 'carry';

export interface User {
  id: string;
  name: string;
  age: number;
  height: number; // cm
  weight: number; // kg
  sex: Sex;
  trainingExperience: TrainingExperience;
  gymType: GymType;
  equipment: Equipment[];
  primaryGoal: PrimaryGoal;
  daysPerWeek: number;
  preferredSplit: WorkoutSplit;
  onboardingComplete: boolean;
  calibrationComplete: boolean;
}

export interface Set {
  weight: number;
  reps: number;
  rpe?: number;
  completedAt: string;
  formIssues?: string[];
  pain?: string;
}

export interface ExerciseSession {
  exerciseId: string;
  sets: Set[];
  targetWeight: number;
  targetReps: number;
  feedback?: string;
}

export interface Workout {
  id: string;
  date: string;
  name: string;
  exercises: ExerciseSession[];
  status: WorkoutStatus;
  notes?: string;
  createdAt: string;
}

export interface Meal {
  name: string;
  protein: number;
  calories?: number;
}

export interface NutritionLog {
  date: string;
  protein: number;
  calories?: number;
  meals: Meal[];
}

export interface BodyMetric {
  date: string;
  weight: number;
  waist?: number;
  bodyFat?: number;
}

export interface RecompScoreComponent {
  name: string;
  value: number;
  weight: number;
}

export interface BodyRecompScore {
  date: string;
  score: number;
  components: RecompScoreComponent[];
}

export interface StrengthEstimate {
  exerciseId: string;
  estimatedMax: number;
  lastUpdated: string;
  progressionRate: number;
}

export interface CoachMessage {
  id: string;
  type: 'recommendation' | 'feedback' | 'observation' | 'milestone';
  message: string;
  reason: string;
  timestamp: string;
  dismissed: boolean;
}

export interface AppState {
  user: User | null;
  workouts: Workout[];
  nutritionLogs: NutritionLog[];
  bodyMetrics: BodyMetric[];
  recompScores: BodyRecompScore[];
  strengthEstimates: StrengthEstimate[];
  coachMessages: CoachMessage[];
  currentWorkoutId: string | null;
}