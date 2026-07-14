import { useState, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAppState } from '../../context/AppContext';
import { estimateCalibrationExercises, estimateCalibrationSet } from '../../lib/calibration';
import { exercises } from '../../data/exercises';
import type { ExerciseSession, Set } from '../../types';

export function CalibrationWorkout() {
  const { state, dispatch } = useAppState();
  const navigate = useNavigate();
  const [currentIndex, setCurrentIndex] = useState(0);
  const [sets, setSets] = useState<Record<string, Set[]>>({});
  const [currentSetNumber, setCurrentSetNumber] = useState(1);
  const [weight, setWeight] = useState(0);
  const [reps, setReps] = useState(0);
  const [completed, setCompleted] = useState(false);

  const user = state.user!;

  const calibrationExercises = useMemo(() => estimateCalibrationExercises(user), [user]);

  const currentExerciseId = calibrationExercises[currentIndex];
  const calibrationSet = useMemo(
    () => currentExerciseId ? estimateCalibrationSet(currentExerciseId, user, currentSetNumber) : { weight: 0, reps: 0 },
    [currentExerciseId, currentSetNumber, user]
  );

  const exercise = useMemo(() => {
    return exercises.find(e => e.id === currentExerciseId);
  }, [currentExerciseId]);

  const handleSaveSet = () => {
    const newSet: Set = {
      weight,
      reps,
      completedAt: new Date().toISOString(),
    };

    setSets(prev => ({
      ...prev,
      [currentExerciseId]: [...(prev[currentExerciseId] || []), newSet],
    }));

    if (currentSetNumber < 3) {
      setCurrentSetNumber(prev => prev + 1);
      setWeight(0);
      setReps(0);
    } else {
      if (currentIndex < calibrationExercises.length - 1) {
        setCurrentIndex(prev => prev + 1);
        setCurrentSetNumber(1);
        setWeight(0);
        setReps(0);
      } else {
        setCompleted(true);
      }
    }
  };

  const finishCalibration = () => {
    const exerciseSessions: ExerciseSession[] = calibrationExercises.map(exId => ({
      exerciseId: exId,
      sets: sets[exId] || [],
      targetWeight: 0,
      targetReps: 5,
    }));

    dispatch({
      type: 'ADD_WORKOUT',
      payload: {
        id: `cal-${Date.now()}`,
        date: new Date().toISOString().split('T')[0],
        name: 'Calibration Session',
        exercises: exerciseSessions,
        status: 'completed',
        createdAt: new Date().toISOString(),
      },
    });

    dispatch({ type: 'UPDATE_USER', payload: { calibrationComplete: true, onboardingComplete: true } });
    navigate('/', { replace: true });
  };

  if (!currentExerciseId) return null;

  const exerciseName = exercise?.name || currentExerciseId;

  return (
    <div className="px-4 py-8">
      <h2 className="text-2xl font-bold text-white mb-2">Calibration</h2>
      <p className="text-gray-500 text-sm mb-6">
        Let's find your starting weights. I'll guide you through {calibrationExercises.length} exercises.
      </p>

      <div className="mb-4">
        <div className="flex justify-between text-xs text-gray-500 mb-2">
          <span>Exercise {currentIndex + 1} of {calibrationExercises.length}</span>
          <span>Set {currentSetNumber} of 3</span>
        </div>
        <div className="w-full bg-surface-700 rounded-full h-1">
          <div
            className="bg-electric-500 h-1 rounded-full transition-all"
            style={{ width: `${((currentIndex * 3 + currentSetNumber - 1) / (calibrationExercises.length * 3)) * 100}%` }}
          />
        </div>
      </div>

      <div className="bg-surface-800 border border-surface-700 rounded-xl p-4 mb-6">
        <h3 className="text-lg font-semibold text-white mb-1">{exerciseName}</h3>
        <p className="text-sm text-gray-400">Suggested: {calibrationSet.weight}kg × {calibrationSet.reps} reps</p>
      </div>

      <div className="space-y-4">
        <div className="flex gap-3">
          <div className="flex-1">
            <label className="text-sm text-gray-400 mb-1 block">Weight (kg)</label>
            <input
              type="number"
              value={weight || ''}
              onChange={e => setWeight(Number(e.target.value))}
              className="w-full bg-surface-800 border border-surface-600 rounded-lg px-3 py-2.5 text-white focus:outline-none focus:border-electric-500"
              step="0.5"
              min="0"
            />
          </div>
          <div className="flex-1">
            <label className="text-sm text-gray-400 mb-1 block">Reps</label>
            <input
              type="number"
              value={reps || ''}
              onChange={e => setReps(Number(e.target.value))}
              className="w-full bg-surface-800 border border-surface-600 rounded-lg px-3 py-2.5 text-white focus:outline-none focus:border-electric-500"
              min="0"
            />
          </div>
        </div>

        <button
          onClick={handleSaveSet}
          disabled={!weight || !reps}
          className="w-full bg-electric-500 hover:bg-electric-400 disabled:bg-surface-600 disabled:text-gray-500 text-white font-medium py-3 rounded-xl transition-colors"
        >
          {currentSetNumber < 3 ? 'Save & Next Set' : 'Save Exercise'}
        </button>
      </div>

      {completed && (
        <div className="fixed inset-0 bg-surface-900/90 flex items-center justify-center p-4 z-50">
          <div className="bg-surface-800 border border-surface-700 rounded-xl p-6 max-w-sm w-full text-center">
            <div className="text-4xl mb-4">🎯</div>
            <h3 className="text-xl font-bold text-white mb-2">Calibration Complete</h3>
            <p className="text-gray-400 text-sm mb-6">
              I now have a baseline for your strength levels. Your program is ready.
            </p>
            <button
              onClick={finishCalibration}
              className="w-full bg-electric-500 hover:bg-electric-400 text-white font-medium py-3 rounded-xl transition-colors"
            >
              Start Your Journey
            </button>
          </div>
        </div>
      )}
    </div>
  );
}