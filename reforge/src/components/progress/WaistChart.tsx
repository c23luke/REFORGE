import { LineChart, Line, XAxis, YAxis, ResponsiveContainer, Tooltip } from 'recharts';
import type { BodyMetric } from '../../types';

interface WaistChartProps {
  metrics: BodyMetric[];
}

export function WaistChart({ metrics }: WaistChartProps) {
  const waistMetrics = metrics.filter(m => m.waist !== undefined);

  if (waistMetrics.length < 2) {
    return <p className="text-gray-500 text-sm">Log your waist measurement to see trends here.</p>;
  }

  const data = [...waistMetrics]
    .sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime())
    .slice(-30)
    .map(m => ({
      date: new Date(m.date).toLocaleDateString('en-US', { month: 'short', day: 'numeric' }),
      waist: m.waist!,
    }));

  const minWaist = Math.min(...data.map(d => d.waist));
  const maxWaist = Math.max(...data.map(d => d.waist));
  const padding = (maxWaist - minWaist) * 0.2 || 1;

  return (
    <div className="w-full h-48">
      <ResponsiveContainer width="100%" height="100%">
        <LineChart data={data}>
          <XAxis dataKey="date" tick={{ fill: '#6b7280', fontSize: 11 }} axisLine={false} tickLine={false} />
          <YAxis
            domain={[minWaist - padding, maxWaist + padding]}
            tick={{ fill: '#6b7280', fontSize: 11 }}
            axisLine={false}
            tickLine={false}
            width={40}
          />
          <Tooltip
            contentStyle={{ background: '#1a1a1a', border: '1px solid #2a2a2a', borderRadius: '8px', fontSize: '12px' }}
            labelStyle={{ color: '#e5e5e5' }}
          />
          <Line type="monotone" dataKey="waist" stroke="#10b981" strokeWidth={2} dot={false} />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
}