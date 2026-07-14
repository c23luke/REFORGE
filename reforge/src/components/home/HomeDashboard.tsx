import { useState, useEffect } from 'react';
import { useAppState } from '../../context/AppContext';
import { useCoach } from '../../hooks/useCoach';
import { useBodyRecompScore } from '../../hooks/useBodyRecompScore';
import { TodayMission } from './TodayMission';
import { MorningWeightCard } from './MorningWeightCard';
import { TodayWorkoutCard } from './TodayWorkoutCard';
import { ProteinCard } from './ProteinCard';
import { RecompScoreCard } from './RecompScoreCard';
import { CoachRecommendation } from './CoachRecommendation';
import { getCoachAdvice } from '../../lib/coach';

export function HomeDashboard() {
  const { state, dispatch } = useAppState();
  const today = new Date().toISOString().split('T')[0];
  const user = state.user;

  const coachMessages = useCoach(
    user,
    state.workouts,
    state.bodyMetrics,
    state.nutritionLogs,
    today
  );

  const recompScore = useBodyRecompScore(
    state.bodyMetrics,
    state.nutritionLogs,
    state.workouts,
    state.recompScores
  );

  // Generate coach recommendations
  useEffect(() => {
    if (!user || !state.user?.onboardingComplete) return;

    // Add coach messages to state if not already there
    for (const msg of coachMessages) {
      const exists = state.coachMessages.some(m => m.id === msg.id);
      if (!exists) {
        dispatch({ type: 'ADD_COACH_MESSAGE', payload: msg });
      }
    }
  }, [coachMessages, state.coachMessages, dispatch, user, state.user?.onboardingComplete]);

  // Save recomp score
  useEffect(() => {
    if (recompScore && !state.recompScores.some(s => s.date === recompScore.date)) {
      dispatch({ type: 'ADD_RECOMP_SCORE', payload: recompScore });
    }
  }, [recompScore]);

  const missions: string[] = [];
  if (user) {
    const weighedToday = state.bodyMetrics.some(m => m.date === today);
    if (!weighedToday) missions.push('Log your morning weight');
    const hasWorkout = state.workouts.some(w => w.date === today);
    if (hasWorkout) missions.push('Complete today\'s training session');
    const todayLog = state.nutritionLogs.find(l => l.date === today);
    if (!todayLog || todayLog.protein < 160) missions.push('Hit your protein target');
  }

  return (
    <div className="space-y-4">
      <header className="mb-2">
        <h1 className="text-2xl font-bold text-white">
          {user ? `Good ${new Date().getHours() < 12 ? 'Morning' : new Date().getHours() < 18 ? 'Afternoon' : 'Evening'}, ${user.name.split(' ')[0]}` : 'Reforge'}
        </h1>
        <p className="text-sm text-gray-500">
          {new Date().toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric' })}
        </p>
      </header>

      {missions.length > 0 && <TodayMission messages={missions} />}

      <CoachRecommendation />

      <MorningWeightCard />
      <TodayWorkoutCard />
      <ProteinCard />
      <RecompScoreCard score={recompScore} />
    </div>
  );
}