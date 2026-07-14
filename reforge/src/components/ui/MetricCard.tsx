import type { ReactNode } from 'react';

interface MetricCardProps {
  title: string;
  children: ReactNode;
  className?: string;
  accent?: 'blue' | 'emerald' | 'amber' | 'none';
}

export function MetricCard({ title, children, className = '', accent = 'none' }: MetricCardProps) {
  const accentBorder = accent === 'blue' ? 'border-l-electric-500' : accent === 'emerald' ? 'border-l-emerald-500' : accent === 'amber' ? 'border-l-amber-500' : 'border-l-surface-600';

  return (
    <div className={`bg-surface-800 border border-surface-700 rounded-xl p-4 border-l-2 ${accentBorder} ${className}`}>
      <h3 className="text-sm font-medium text-gray-400 uppercase tracking-wider mb-3">{title}</h3>
      {children}
    </div>
  );
}