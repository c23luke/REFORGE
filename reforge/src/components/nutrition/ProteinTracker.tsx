import { useState } from 'react';
import { useAppState } from '../../context/AppContext';
import { MetricCard } from '../ui/MetricCard';
import { ProgressBar } from '../ui/ProgressBar';

const PROTEIN_TARGET = 160;

export function ProteinTracker() {
  const { state, dispatch } = useAppState();
  const today = new Date().toISOString().split('T')[0];
  const todayLog = state.nutritionLogs.find(l => l.date === today);

  const [mealName, setMealName] = useState('');
  const [mealProtein, setMealProtein] = useState(0);
  const [mealCalories, setMealCalories] = useState<number | undefined>();

  const currentProtein = todayLog?.protein ?? 0;
  const meals = todayLog?.meals ?? [];

  const addMeal = () => {
    if (!mealProtein) return;

    const newMeals = [...meals, {
      name: mealName || 'Meal',
      protein: mealProtein,
      calories: mealCalories,
    }];
    const totalProtein = newMeals.reduce((sum, m) => sum + m.protein, 0);
    const totalCalories = newMeals.reduce((sum, m) => sum + (m.calories ?? 0), 0);

    dispatch({
      type: 'ADD_NUTRITION_LOG',
      payload: {
        date: today,
        protein: totalProtein,
        calories: totalCalories || undefined,
        meals: newMeals,
      },
    });

    setMealName('');
    setMealProtein(0);
    setMealCalories(undefined);
  };

  const removeMeal = (index: number) => {
    const newMeals = meals.filter((_, i) => i !== index);
    const totalProtein = newMeals.reduce((sum, m) => sum + m.protein, 0);
    const totalCalories = newMeals.reduce((sum, m) => sum + (m.calories ?? 0), 0);

    dispatch({
      type: 'ADD_NUTRITION_LOG',
      payload: {
        date: today,
        protein: totalProtein,
        calories: totalCalories || undefined,
        meals: newMeals,
      },
    });
  };

  return (
    <div className="px-4 py-4 space-y-4">
      <header>
        <h1 className="text-2xl font-bold text-white">Protein Tracker</h1>
        <p className="text-sm text-gray-500">Track your daily protein intake</p>
      </header>

      <MetricCard title="Daily Progress" accent="amber">
        <ProgressBar
          value={currentProtein}
          max={PROTEIN_TARGET}
          color="amber"
          showPercent
          label={`${Math.round(currentProtein)}g of ${PROTEIN_TARGET}g`}
        />
        {todayLog?.calories && (
          <p className="text-xs text-gray-500 mt-2">{todayLog.calories} calories logged</p>
        )}
      </MetricCard>

      <MetricCard title="Add Meal" accent="none">
        <div className="space-y-3">
          <div>
            <label className="text-xs text-gray-500 mb-1 block">Meal Name</label>
            <input
              type="text"
              value={mealName}
              onChange={e => setMealName(e.target.value)}
              placeholder="e.g., Chicken & Rice"
              className="w-full bg-surface-900 border border-surface-600 rounded-lg px-3 py-2 text-white text-sm focus:outline-none focus:border-electric-500"
            />
          </div>
          <div className="flex gap-3">
            <div className="flex-1">
              <label className="text-xs text-gray-500 mb-1 block">Protein (g)</label>
              <input
                type="number"
                value={mealProtein || ''}
                onChange={e => setMealProtein(Number(e.target.value))}
                className="w-full bg-surface-900 border border-surface-600 rounded-lg px-3 py-2 text-white text-sm focus:outline-none focus:border-electric-500"
              />
            </div>
            <div className="flex-1">
              <label className="text-xs text-gray-500 mb-1 block">Calories</label>
              <input
                type="number"
                value={mealCalories ?? ''}
                onChange={e => setMealCalories(Number(e.target.value) || undefined)}
                className="w-full bg-surface-900 border border-surface-600 rounded-lg px-3 py-2 text-white text-sm focus:outline-none focus:border-electric-500"
              />
            </div>
          </div>
          <button
            onClick={addMeal}
            disabled={!mealProtein}
            className="w-full bg-electric-500 hover:bg-electric-400 disabled:bg-surface-600 disabled:text-gray-500 text-white font-medium py-2 rounded-lg transition-colors"
          >
            Add Meal
          </button>
        </div>
      </MetricCard>

      {meals.length > 0 && (
        <MetricCard title="Today's Meals" accent="none">
          <div className="space-y-2">
            {meals.map((meal, i) => (
              <div key={i} className="flex items-center justify-between bg-surface-900 rounded-lg p-3">
                <div>
                  <p className="text-sm text-white font-medium">{meal.name}</p>
                  <p className="text-xs text-gray-500">
                    {meal.protein}g protein{meal.calories ? ` • ${meal.calories} cal` : ''}
                  </p>
                </div>
                <button
                  onClick={() => removeMeal(i)}
                  className="text-gray-600 hover:text-red-400 text-xs"
                >
                  ✕
                </button>
              </div>
            ))}
          </div>
        </MetricCard>
      )}
    </div>
  );
}