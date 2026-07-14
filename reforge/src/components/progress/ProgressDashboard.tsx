import { useAppState } from '../../context/AppContext';
import { MetricCard } from '../ui/MetricCard';
import { RecompScoreCard } from '../home/RecompScoreCard';
import { WeightChart } from './WeightChart';
import { WaistChart } from './WaistChart';
import { StrengthChart } from './StrengthChart';

export function ProgressDashboard() {
  const { state } = useAppState();
  const recompScore = state.recompScores[state.recompScores.length - 1] ?? null;

  // Calculate overall trend
  const metrics = [...state.bodyMetrics].sort(
    (a, b) => new Date(a.date).getTime() - new Date(b.date).getTime()
  );

  return (
    <div className="px-4 py-4 space-y-4">
      <header>
        <h1 className="text-2xl font-bold text-white">Progress</h1>
        <p className="text-sm text-gray-500">
          {metrics.length > 0
            ? `${metrics.length} data points tracked`
            : 'Start tracking to see your progress'}
        </p>
      </header>

      <RecompScoreCard score={recompScore} />

      <MetricCard title="Weight Trend" accent="blue">
        <WeightChart metrics={state.bodyMetrics} />
      </MetricCard>

      <MetricCard title="Waist Trend" accent="emerald">
        <WaistChart metrics={state.bodyMetrics} />
      </MetricCard>

      <MetricCard title="Strength" accent="none">
        <StrengthChart workouts={state.workouts} estimates={state.strengthEstimates} />
      </MetricCard>
    </div>
  );
}