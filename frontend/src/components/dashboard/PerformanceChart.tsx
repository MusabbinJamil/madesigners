import {
  ResponsiveContainer,
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
} from 'recharts';
import performanceData from '../../data/performance.json';
import { formatNumber, formatCurrency } from '../../utils/formatters';

interface PerformanceChartProps {
  from: Date;
  to: Date;
}

export default function PerformanceChart({ from, to }: PerformanceChartProps) {
  const data = performanceData
    .filter((d) => {
      const date = new Date(d.date);
      return date >= from && date <= to;
    })
    .map((d) => ({
      ...d,
      date: new Date(d.date).toLocaleDateString('en-US', { month: 'short', day: 'numeric' }),
    }));

  return (
    <div className="bg-white dark:bg-gray-900 rounded-xl border border-gray-200 dark:border-gray-800 p-5">
      <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
        Performance Trend ({data.length} day{data.length !== 1 ? 's' : ''})
      </h3>
      <div className="h-80">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={data} margin={{ top: 5, right: 20, left: 10, bottom: 5 }}>
            <CartesianGrid strokeDasharray="3 3" className="stroke-gray-200 dark:stroke-gray-700" />
            <XAxis
              dataKey="date"
              tick={{ fontSize: 12 }}
              className="text-gray-500"
              interval="preserveStartEnd"
            />
            <YAxis tick={{ fontSize: 12 }} className="text-gray-500" />
            <Tooltip
              contentStyle={{
                backgroundColor: 'var(--tooltip-bg, #fff)',
                border: '1px solid var(--tooltip-border, #e5e7eb)',
                borderRadius: '8px',
                color: 'var(--tooltip-text, #1f2937)',
              }}
              labelStyle={{
                color: 'var(--tooltip-text, #1f2937)',
              }}
              itemStyle={{
                color: 'var(--tooltip-text, #1f2937)',
              }}
              formatter={(value: number, name: string) => {
                if (name === 'spend') return [formatCurrency(value), 'Spend'];
                return [formatNumber(value), name.charAt(0).toUpperCase() + name.slice(1)];
              }}
            />
            <Legend />
            <Line type="monotone" dataKey="impressions" stroke="#6366f1" strokeWidth={2} dot={false} />
            <Line type="monotone" dataKey="clicks" stroke="#06b6d4" strokeWidth={2} dot={false} />
            <Line type="monotone" dataKey="conversions" stroke="#10b981" strokeWidth={2} dot={false} />
            <Line type="monotone" dataKey="spend" stroke="#f59e0b" strokeWidth={2} dot={false} />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
