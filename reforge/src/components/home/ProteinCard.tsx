import { useState } from 'react';
import { MetricCard } from '../ui/MetricCard';
import { ProgressBar } from '../ui/ProgressBar';
import { useAppState } from '../../context/AppContext';

const PROTEIN_TARGET = 160;

export function ProteinCard() {
  const { state, dispatch } = useAppState();
  const today = new Date().toISOString().split('T')[0];
  const todayLog = state.nutritionLogs.find(l => l.date === today);
  const [protein, setProtein] = useState(todayLog?.protein ?? 0);
  const [mealName, setMealName] = useState('');
  const [mealProtein, setMealProtein] = useState(0);

  const addMeal = () => {
    if (!mealProtein) return;

    const currentProtein = protein + mealProtein;
    const newMeals = [
      ...(todayLog?.meals ?? []),
      { name: mealName || 'Meal', protein: mealProtein, calories: undefined },
    ];

    dispatch({
      type: 'ADD_NUTRITION_LOG',
      payload: {
        date: today,
        protein: currentProtein,
        meals: newMeals,
      },
    });

    setProtein(currentProtein);
    setMealName('');
    setMealProtein(0);
  };

  return (
    <MetricCard title="Protein" accent="amber">
      <ProgressBar value={protein} max={PROTEIN_TARGET} color="amber" showPercent label={`${Math.round(protein)}g / ${PROTEIN_TARGET}g`} />

      <div className="mt-3 space-y-2">
        <div className="flex gap-2">
          <input
            type="text"
            value={mealName}
            onChange={e => setMealName(e.target.value)}
            placeholder="Meal name"
            className="flex-1 bg-surface-900 border border-surface-600 rounded-lg px-2 py-1.5 text-white text-xs focus:outline-none focus:border-electric-500"
          />
          <input
            type="number"
            value={mealProtein || ''}
            onChange={e => setMealProtein(Number(e.target.value))}
            placeholder="Protein (g)"
            className="w-20 bg-surface-900 border border-surface-600 rounded-lg px-2 py-1.5 text-white text-xs focus:outline-none focus:border-electric-500"
          />
          <button
            onClick={addMeal}
            disabled={!mealProtein}
            className="bg-electric-500 hover:bg-electric-400 disabled:bg-surface-600 text-white text-xs px-3 py-1.5 rounded-lg transition-colors"
          >
            +Add
          </button>
        </div>

        {todayLog && todayLog.meals.length > 0 && (
          <div className="space-y-1">
            {todayLog.meals.map((meal, i) => (
              <div key={i} className="flex justify-between text-xs text-gray-400">
                <span>{meal.name}</span>
                <span className="text-gray-300">{meal.protein}g</span>
              </div>
            ))}
          </div>
        )}
      </div>
    </MetricCard>
  );
}