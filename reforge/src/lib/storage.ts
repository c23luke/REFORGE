import type { AppState } from '../types';

const STORAGE_KEY = 'reforge-app-state';

const defaultState: AppState = {
  user: null,
  workouts: [],
  nutritionLogs: [],
  bodyMetrics: [],
  recompScores: [],
  strengthEstimates: [],
  coachMessages: [],
  currentWorkoutId: null,
};

export function loadState(): AppState {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return { ...defaultState };
    return JSON.parse(raw) as AppState;
  } catch {
    return { ...defaultState };
  }
}

export function saveState(state: AppState): void {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch (e) {
    console.error('Failed to save state:', e);
  }
}

export function clearState(): void {
  try {
    localStorage.removeItem(STORAGE_KEY);
  } catch (e) {
    console.error('Failed to clear state:', e);
  }
}

export function getDefaultState(): AppState {
  return { ...defaultState };
}