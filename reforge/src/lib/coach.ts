import type { CoachMessage, User, Workout, BodyMetric, NutritionLog } from '../types';

let messageCounter = 0;

function createMessage(type: CoachMessage['type'], message: string, reason: string): CoachMessage {
  messageCounter++;
  return {
    id: `msg-${Date.now()}-${messageCounter}`,
    type,
    message,
    reason,
    timestamp: new Date().toISOString(),
    dismissed: false,
  };
}

export function generateWelcomeMessage(user: User): CoachMessage {
  const name = user.name.split(' ')[0];
  return createMessage(
    'milestone',
    `Welcome to Reforge, ${name}. I've analyzed your profile and I'm ready to build your program.`,
    `Based on your ${user.trainingExperience} experience level, ${user.gymType} gym setup, and goal of ${formatGoal(user.primaryGoal)}, I've designed a ${user.daysPerWeek}-day ${formatSplit(user.preferredSplit)} split to maximize your results.`
  );
}

export function generateWeightReminder(): CoachMessage {
  return createMessage(
    'observation',
    "Morning weigh-in time. Same time, same conditions — let's keep that data clean.",
    "Tracking your morning weight first thing after waking up (after using the bathroom, before eating/drinking) gives us the most consistent data point. This lets me accurately trend your body composition changes."
  );
}

export function generateWorkoutRecommendation(workout: Workout, user: User): CoachMessage {
  return createMessage(
    'recommendation',
    `${workout.name} is ready. ${workout.exercises.length} exercises programmed for today.`,
    `I've structured today's session based on your last ${getRecentWorkoutCount(user)} workouts. The volume and intensity are calibrated to drive progression while managing fatigue.`
  );
}

export function generateProteinReminder(current: number, target: number): CoachMessage {
  const pct = Math.round((current / target) * 100);
  if (pct < 50) {
    return createMessage(
      'observation',
      `You're at ${pct}% of your protein target. Let's close the gap.`,
      `Protein is the primary driver of muscle protein synthesis during a recomp. At ${pct}%, you're leaving gains on the table. Spread remaining protein across 1-2 more meals.`
    );
  }
  if (pct < 80) {
    return createMessage(
      'recommendation',
      `Good progress on protein — ${pct}% there. Keep it up.`,
      `You're in the zone where additional protein has the highest marginal benefit. Aim to hit the full target — every gram matters for recovery.`
    );
  }
  return createMessage(
    'milestone',
    `Protein target achieved! ${Math.round(current)}g — nice work.`,
    `Hitting your protein target consistently is the single most impactful dietary lever for body recomposition. Your muscles have the building blocks they need to recover and grow.`
  );
}

export function generateProgressObservation(metrics: BodyMetric[]): CoachMessage | null {
  if (metrics.length < 2) return null;

  const sorted = [...metrics].sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
  const current = sorted[0];
  const previous = sorted[1];

  const weightDelta = current.weight - previous.weight;
  const absDelta = Math.abs(weightDelta);
  const direction = weightDelta < 0 ? 'down' : 'up';

  // Waist measurement check
  if (current.waist && previous.waist) {
    const waistDelta = current.waist - previous.waist;
    // Weight stable but waist down = recomp win
    if (absDelta < 0.5 && waistDelta < 0) {
      return createMessage(
        'milestone',
        `Weight stable, waist ${Math.abs(waistDelta).toFixed(1)}cm smaller. This is exactly what recomp looks like.`,
        `Your weight staying steady while your waist decreases is the hallmark of successful body recomposition. You're losing fat and building muscle simultaneously. Keep doing exactly what you're doing.`
      );
    }
  }

  if (absDelta > 0.3) {
    return createMessage(
      'observation',
      `Weight moved ${direction} by ${absDelta.toFixed(1)}kg since last reading.`,
      `${direction === 'down' ? 'Decreasing' : 'Increasing'} weight trend detected. ${direction === 'down' ? 'This aligns with fat loss. Make sure the rate stays sustainable (0.5-1% of body weight per week max).' : 'For recomp goals, we want weight stable or slightly decreasing. If this continues, check nutrition adherence.'}`
    );
  }

  return null;
}

export function generateSetFeedback(
  exerciseName: string,
  setNumber: number,
  repsCompleted: number,
  targetReps: number,
  rpe: number,
  pastPerformance: { avgReps: number; maxWeight: number }
): CoachMessage {
  const repsInZone = repsCompleted >= targetReps - 2 && repsCompleted <= targetReps + 1;

  if (repsInZone && rpe <= 7) {
    return createMessage(
      'feedback',
      `Set ${setNumber}: ${repsCompleted} @ ${rpe} RPE. Smooth — you had more in the tank.`,
      `With ${targetReps - repsCompleted} reps left at RPE ${rpe}, I'd estimate you had 2-3 reps in reserve. Next set, let's try adding 2.5kg and see how it feels.`
    );
  }

  if (rpe >= 9) {
    return createMessage(
      'feedback',
      `Set ${setNumber}: ${repsCompleted} @ ${rpe} RPE. That was a grinder.`,
      `At RPE ${rpe}, you were 1 rep or less from failure. I'd keep the weight the same for the next set — focus on clean reps. Based on your history with ${exerciseName}, this is near your current max for this rep range.`
    );
  }

  if (rpe <= 5 && repsCompleted >= targetReps) {
    return createMessage(
      'feedback',
      `Set ${setNumber}: ${repsCompleted} @ ${rpe} RPE. Too easy — let's bump it up.`,
      `At RPE ${rpe}, you had 5+ reps in reserve. That means the weight is too light to drive adaptation. Let's increase by 5kg for the next set.`
    );
  }

  return createMessage(
    'feedback',
    `Set ${setNumber}: ${repsCompleted} reps at RPE ${rpe}. Noted.`,
    `Based on this set and your history (avg ${pastPerformance.avgReps.toFixed(0)} reps), I'll adjust the next set recommendation accordingly.`
  );
}

export function generateMilestoneMessage(milestone: string, context: string): CoachMessage {
  return createMessage('milestone', milestone, context);
}

function formatGoal(goal: string): string {
  return goal.replace(/_/g, ' ');
}

function formatSplit(split: string): string {
  return split.replace(/_/g, ' ');
}

function getRecentWorkoutCount(user: User): number {
  return 3; // placeholder
}

export function getCoachAdvice(
  context: 'pre-workout' | 'post-workout' | 'nutrition' | 'general',
  user: User,
  recentWorkouts: Workout[],
  recentMetrics: BodyMetric[]
): CoachMessage {
  const name = user.name.split(' ')[0];

  if (context === 'pre-workout') {
    const lastWorkout = recentWorkouts[0];
    if (lastWorkout) {
      return createMessage(
        'recommendation',
        `Ready for ${lastWorkout.name}, ${name}? Let's beat last week's numbers.`,
        `Your last session showed strong technique. Focus on progressive overload — even 2.5kg more or 1 extra rep is progress. I'll coach you set by set.`
      );
    }
  }

  if (context === 'post-workout') {
    return createMessage(
      'observation',
      `Solid session, ${name}. Recovery starts now — prioritize protein and sleep.`,
      `Post-workout is when your body is most receptive to nutrients. Aim for 30-40g of protein within the next 2 hours to maximize muscle protein synthesis.`
    );
  }

  if (context === 'nutrition') {
    return createMessage(
      'recommendation',
      `${name}, nutrition tip: front-load your protein. Aim for 30g+ at breakfast.`,
      `Distributing protein evenly across 3-4 meals (30-40g each) optimizes muscle protein synthesis throughout the day vs. eating most of it in one meal.`
    );
  }

  return createMessage(
    'observation',
    `Consistency is the real secret, ${name}. Keep showing up.`,
    `Looking at your data, the days you train and hit your protein are the days that drive real change. Everything else is optimization — showing up is the requirement.`
  );
}