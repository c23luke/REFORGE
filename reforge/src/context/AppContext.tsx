import { createContext, useContext, useReducer, useEffect, type ReactNode } from 'react';
import type { AppState, User, Workout, BodyMetric, NutritionLog, StrengthEstimate, CoachMessage, BodyRecompScore } from '../types';
import { loadState, saveState } from '../lib/storage';

type Action =
  | { type: 'SET_USER'; payload: User }
  | { type: 'UPDATE_USER'; payload: Partial<User> }
  | { type: 'ADD_WORKOUT'; payload: Workout }
  | { type: 'UPDATE_WORKOUT'; payload: Workout }
  | { type: 'ADD_BODY_METRIC'; payload: BodyMetric }
  | { type: 'ADD_NUTRITION_LOG'; payload: NutritionLog }
  | { type: 'UPDATE_NUTRITION_LOG'; payload: NutritionLog }
  | { type: 'SET_STRENGTH_ESTIMATES'; payload: StrengthEstimate[] }
  | { type: 'ADD_COACH_MESSAGE'; payload: CoachMessage }
  | { type: 'DISMISS_COACH_MESSAGE'; payload: string }
  | { type: 'SET_CURRENT_WORKOUT'; payload: string | null }
  | { type: 'ADD_RECOMP_SCORE'; payload: BodyRecompScore }
  | { type: 'RESET' };

function appReducer(state: AppState, action: Action): AppState {
  switch (action.type) {
    case 'SET_USER':
      return { ...state, user: action.payload };
    case 'UPDATE_USER':
      return { ...state, user: state.user ? { ...state.user, ...action.payload } : null };
    case 'ADD_WORKOUT':
      return { ...state, workouts: [...state.workouts, action.payload] };
    case 'UPDATE_WORKOUT':
      return {
        ...state,
        workouts: state.workouts.map(w => w.id === action.payload.id ? action.payload : w),
      };
    case 'ADD_BODY_METRIC':
      return {
        ...state,
        bodyMetrics: [
          ...state.bodyMetrics.filter(m => m.date !== action.payload.date),
          action.payload,
        ],
      };
    case 'ADD_NUTRITION_LOG':
      return {
        ...state,
        nutritionLogs: [
          ...state.nutritionLogs.filter(l => l.date !== action.payload.date),
          action.payload,
        ],
      };
    case 'UPDATE_NUTRITION_LOG':
      return {
        ...state,
        nutritionLogs: state.nutritionLogs.map(l =>
          l.date === action.payload.date ? action.payload : l
        ),
      };
    case 'SET_STRENGTH_ESTIMATES':
      return { ...state, strengthEstimates: action.payload };
    case 'ADD_COACH_MESSAGE':
      return { ...state, coachMessages: [...state.coachMessages, action.payload] };
    case 'DISMISS_COACH_MESSAGE':
      return {
        ...state,
        coachMessages: state.coachMessages.map(m =>
          m.id === action.payload ? { ...m, dismissed: true } : m
        ),
      };
    case 'SET_CURRENT_WORKOUT':
      return { ...state, currentWorkoutId: action.payload };
    case 'ADD_RECOMP_SCORE':
      return {
        ...state,
        recompScores: [
          ...state.recompScores.filter(s => s.date !== action.payload.date),
          action.payload,
        ],
      };
    case 'RESET':
      return {
        user: null,
        workouts: [],
        nutritionLogs: [],
        bodyMetrics: [],
        recompScores: [],
        strengthEstimates: [],
        coachMessages: [],
        currentWorkoutId: null,
      };
    default:
      return state;
  }
}

interface AppContextType {
  state: AppState;
  dispatch: React.Dispatch<Action>;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export function AppProvider({ children }: { children: ReactNode }) {
  const [state, dispatch] = useReducer(appReducer, null, () => loadState());

  // Auto-save on state changes
  useEffect(() => {
    saveState(state);
  }, [state]);

  return (
    <AppContext.Provider value={{ state, dispatch }}>
      {children}
    </AppContext.Provider>
  );
}

export function useAppState() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('useAppState must be used within AppProvider');
  return ctx;
}