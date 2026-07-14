import { MetricCard } from '../ui/MetricCard';
import type { BodyRecompScore } from '../../types';

interface RecompScoreCardProps {
  score: BodyRecompScore | null;
}

export function RecompScoreCard({ score }: RecompScoreCardProps) {
  if (!score) {
    return (
      <MetricCard title="Body Recomp Score" accent="emerald">
        <p className="text-gray-500 text-sm">Track your metrics to calculate your Recomp Score.</p>
      </MetricCard>
    );
  }

  const scoreColor = score.score >= 70 ? 'text-emerald-500' : score.score >= 50 ? 'text-amber-500' : 'text-amber-400';

  return (
    <MetricCard title="Body Recomp Score" accent="emerald">
      <div className="flex items-end gap-3 mb-3">
        <span className={`text-4xl font-bold ${scoreColor}`}>{score.score}</span>
        <span className="text-sm text-gray-500 mb-1">/ 100</span>
      </div>
      <div className="space-y-1.5">
        {score.components.map(c => (
          <div key={c.name} className="flex items-center justify-between text-xs">
            <span className="text-gray-400">{c.name}</span>
            <div className="flex items-center gap-2">
              <div className="w-24 bg-surface-700 rounded-full h-1.5">
                <div
                  className="bg-electric-500 h-1.5 rounded-full"
                  style={{ width: `${c.value}%` }}
                />
              </div>
              <span className="text-gray-300 w-6 text-right">{c.value}</span>
            </div>
          </div>
        ))}
      </div>
    </MetricCard>
  );
}