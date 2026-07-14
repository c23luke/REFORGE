interface ProgressBarProps {
  value: number;
  max: number;
  label?: string;
  color?: 'blue' | 'emerald' | 'amber' | 'gray';
  showPercent?: boolean;
}

export function ProgressBar({ value, max, label, color = 'blue', showPercent = false }: ProgressBarProps) {
  const pct = Math.min(100, Math.round((value / max) * 100));
  const colorClasses = {
    blue: 'bg-electric-500',
    emerald: 'bg-emerald-500',
    amber: 'bg-amber-500',
    gray: 'bg-gray-500',
  };

  return (
    <div className="w-full">
      {(label || showPercent) && (
        <div className="flex justify-between text-xs text-gray-400 mb-1">
          {label && <span>{label}</span>}
          {showPercent && <span>{pct}%</span>}
        </div>
      )}
      <div className="w-full h-2 bg-surface-700 rounded-full overflow-hidden">
        <div
          className={`h-full rounded-full transition-all duration-500 ${colorClasses[color]}`}
          style={{ width: `${pct}%` }}
        />
      </div>
    </div>
  );
}