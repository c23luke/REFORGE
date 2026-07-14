import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAppState } from '../../context/AppContext';
import { SetInput } from '../ui/SetInput';
import { MetricCard } from '../ui/MetricCard';
import { getExerciseById } from '../../data/exercises';
import { suggestNextWeight } from '../../lib/progression';
import { generateSetFeedback } from '../../lib/coach';
import type { ExerciseSession, Set as SetType } from '../../types';

export function TrainingSession() {
  const { state, dispatch } = useAppState();
  const navigate = useNavigate();
  const today = new Date().toISOString().split('T')[0];

  const workoutId = state.currentWorkoutId;
  const workout = state.workouts.find(w => w.id === workoutId) ||
    [...state.workouts].reverse().find(w => w.date === today && w.status === 'scheduled');

  if (!workout) {
    return (
      <div className="px-4 py-8 text-center">
        <h2 className="text-xl font-bold text-white mb-2">No Active Workout</h2>
        <p className="text-gray-500 text-sm mb-4">Create a workout from the home page first.</p>
        <button
          onClick={() => navigate('/')}
          className="bg-electric-500 text-white px-6 py-2 rounded-xl"
        >
          Go Home
        </button>
      </div>
    );
  }

  const [currentExerciseIndex, setCurrentExerciseIndex] = useState(0);
  const [exerciseSessions, setExerciseSessions] = useState<ExerciseSession[]>(workout.exercises);
  const [sessionComplete, setSessionComplete] = useState(false);

  const currentSession = exerciseSessions[currentExerciseIndex];
  const exercise = currentSession ? getExerciseById(currentSession.exerciseId) : null;
  const exerciseSets = currentSession?.sets || [];

  const handleSaveSet = (weight: number, reps: number, rpe: number | undefined) => {
    if (!currentSession) return;

    const newSet: SetType = {
      weight,
      reps,
      rpe,
      completedAt: new Date().toISOString(),
    };

    const updatedSets = [...exerciseSets, newSet];

    // Generate coach feedback
    const lastSet = exerciseSets[exerciseSets.length - 1];
    const strengthEstimate = state.strengthEstimates.find(e => e.exerciseId === currentSession.exerciseId);

    let coachingText = '';
    if (lastSet) {
      const coaching = suggestNextWeight(
        lastSet,
        currentSession.targetReps,
        strengthEstimate
      );
      coachingText = coaching.explanation;

      const feedback = generateSetFeedback(
        exercise?.name || 'Exercise',
        exerciseSets.length + 1,
        reps,
        currentSession.targetReps,
        rpe || 7,
        { avgReps: currentSession.targetReps, maxWeight: lastSet.weight }
      );
      dispatch({ type: 'ADD_COACH_MESSAGE', payload: feedback });
    }

    const updatedSessions = [...exerciseSessions];
    updatedSessions[currentExerciseIndex] = {
      ...currentSession,
      sets: updatedSets,
    };
    setExerciseSessions(updatedSessions);
  };

  const nextExercise = () => {
    if (currentExerciseIndex < exerciseSessions.length - 1) {
      setCurrentExerciseIndex(prev => prev + 1);
    } else {
      finishWorkout();
    }
  };

  const finishWorkout = () => {
    const updatedWorkout = {
      ...workout,
      exercises: exerciseSessions,
      status: 'completed' as const,
    };
    dispatch({ type: 'UPDATE_WORKOUT', payload: updatedWorkout });
    dispatch({ type: 'SET_CURRENT_WORKOUT', payload: null });
    setSessionComplete(true);
  };

  if (sessionComplete) {
    return (
      <div className="px-4 py-8 text-center">
        <div className="text-4xl mb-4">💪</div>
        <h2 className="text-xl font-bold text-white mb-2">Workout Complete</h2>
        <p className="text-gray-500 text-sm mb-6">{workout.name}</p>
        <div className="bg-surface-800 border border-surface-700 rounded-xl p-4 mb-6 text-left">
          <h3 className="text-sm text-gray-400 uppercase mb-2">Session Summary</h3>
          {exerciseSessions.map((s, i) => {
            const ex = getExerciseById(s.exerciseId);
            const vol = s.sets.reduce((sum, set) => sum + set.weight * set.reps, 0);
            return (
              <div key={i} className="flex justify-between text-sm py-1">
                <span className="text-gray-300">{ex?.name || s.exerciseId}</span>
                <span className="text-gray-500">{vol}kg volume</span>
              </div>
            );
          })}
        </div>
        <button
          onClick={() => navigate('/')}
          className="bg-electric-500 text-white px-6 py-2 rounded-xl"
        >
          Back to Home
        </button>
      </div>
    );
  }

  if (!currentSession || !exercise) {
    return (
      <div className="px-4 py-8 text-center">
        <p className="text-gray-500">No exercises found for this workout.</p>
        <button
          onClick={() => navigate('/')}
          className="mt-4 bg-electric-500 text-white px-6 py-2 rounded-xl"
        >
          Go Home
        </button>
      </div>
    );
  }

  return (
    <div className="px-4 py-4 space-y-4">
      <header>
        <h1 className="text-xl font-bold text-white">{workout.name}</h1>
        <p className="text-sm text-gray-500">
          Exercise {currentExerciseIndex + 1} of {exerciseSessions.length}
        </p>
      </header>

      {/* Progress bar */}
      <div className="w-full bg-surface-700 rounded-full h-1">
        <div
          className="bg-electric-500 h-1 rounded-full transition-all"
          style={{ width: `${((currentExerciseIndex + (exerciseSets.length > 0 ? 1 : 0)) / exerciseSessions.length) * 100}%` }}
        />
      </div>

      <MetricCard title={exercise.name} accent="blue">
        <p className="text-sm text-gray-400 mb-3">
          Target: {currentSession.targetWeight}kg × {currentSession.targetReps} reps
        </p>

        {/* Previous sets summary */}
        {exerciseSets.length > 0 && (
          <div className="mb-3 space-y-1">
            <p className="text-xs text-gray-500 uppercase">Completed Sets</p>
            {exerciseSets.map((set, i) => (
              <div key={i} className="flex gap-3 text-xs text-gray-400 bg-surface-900 rounded p-2">
                <span className="text-gray-300">Set {i + 1}:</span>
                <span>{set.weight}kg × {set.reps}</span>
                {set.rpe && <span>RPE {set.rpe}</span>}
              </div>
            ))}
          </div>
        )}

        <SetInput
          setNumber={exerciseSets.length + 1}
          onSave={handleSaveSet}
        />

        <button
          onClick={nextExercise}
          className="w-full mt-3 bg-surface-700 hover:bg-surface-600 text-gray-300 text-sm font-medium py-2 rounded-lg transition-colors"
        >
          {currentExerciseIndex < exerciseSessions.length - 1 ? 'Skip to Next Exercise' : 'Finish Workout'}
        </button>
      </MetricCard>
    </div>
  );
}