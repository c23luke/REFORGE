import type { MovementPattern } from '../types';

export interface PatternInfo {
  id: MovementPattern;
  name: string;
  description: string;
  compoundExercises: string[];
  progressionMultiplier: number; // how fast this pattern typically progresses
}

export const movementPatterns: PatternInfo[] = [
  {
    id: 'vertical_push',
    name: 'Vertical Push',
    description: 'Overhead pressing movements',
    compoundExercises: ['overhead-press', 'dumbbell-shoulder-press', 'arnold-press'],
    progressionMultiplier: 0.8,
  },
  {
    id: 'vertical_pull',
    name: 'Vertical Pull',
    description: 'Pulling from above',
    compoundExercises: ['pull-up', 'lat-pulldown'],
    progressionMultiplier: 1.0,
  },
  {
    id: 'horizontal_push',
    name: 'Horizontal Push',
    description: 'Pushing straight ahead',
    compoundExercises: ['bench-press', 'dumbbell-bench-press', 'incline-bench-press', 'push-up'],
    progressionMultiplier: 1.0,
  },
  {
    id: 'horizontal_pull',
    name: 'Horizontal Pull',
    description: 'Pulling from in front',
    compoundExercises: ['barbell-row', 'dumbbell-row', 'seated-cable-row'],
    progressionMultiplier: 1.1,
  },
  {
    id: 'squat',
    name: 'Squat',
    description: 'Knee-dominant leg movements',
    compoundExercises: ['barbell-squat', 'goblet-squat', 'leg-press', 'bulgarian-split-squat'],
    progressionMultiplier: 1.2,
  },
  {
    id: 'hinge',
    name: 'Hinge',
    description: 'Hip-dominant leg movements',
    compoundExercises: ['deadlift', 'romanian-deadlift', 'hip-thrust', 'good-morning'],
    progressionMultiplier: 1.3,
  },
  {
    id: 'lunge',
    name: 'Lunge',
    description: 'Single-leg split stance movements',
    compoundExercises: ['walking-lunge', 'reverse-lunge', 'lateral-lunge'],
    progressionMultiplier: 0.9,
  },
  {
    id: 'core',
    name: 'Core',
    description: 'Anti-extension, anti-rotation, and flexion',
    compoundExercises: ['plank', 'hanging-leg-raise', 'cable-woodchop', 'pallof-press'],
    progressionMultiplier: 0.5,
  },
  {
    id: 'carry',
    name: 'Carry',
    description: 'Loaded locomotion',
    compoundExercises: ['farmers-carry', 'suitcase-carry'],
    progressionMultiplier: 0.7,
  },
];

export function getPatternInfo(id: string): PatternInfo | undefined {
  return movementPatterns.find(p => p.id === id);
}