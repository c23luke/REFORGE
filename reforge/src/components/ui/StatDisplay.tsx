import { type ReactNode } from 'react';
import { MetricCard } from './MetricCard';

interface StatDisplayProps {
  label: string;
  value: string | number;
  unit?: string;
  trend?: 'up' | 'down' | 'stable';
  icon?: ReactNode;
}

export function StatDisplay({ label, value, unit, trend, icon }: StatDisplayProps) {
  const trendColor = trend === 'up' ? 'text-emerald-500' : trend === 'down' ? 'text-amber-500' : 'text-gray-400';
  const trendArrow = trend === 'up' ? '↑' : trend === 'down' ? '↓' : '→';

  return (
    <div className="flex items-center gap-3 p-3 rounded-lg bg-surface-800 border border-surface-700">
      {icon && <span className="text-electric-500">{icon}</span>}
      <div className="flex-1">
        <div className="text-xs text-gray-500 uppercase tracking-wider">{label}</div>
        <div className="text-lg font-semibold text-white">
          {value}
          {unit && <span className="text-sm text-gray-400 ml-1">{unit}</span>}
        </div>
      </div>
      {trend && (
        <span className={`text-sm font-medium ${trendColor}`}>
          {trendArrow}
        </span>
      )}
    </div>
  );
}