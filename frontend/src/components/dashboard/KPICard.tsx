import type { LucideIcon } from 'lucide-react';
import { TrendingUp, TrendingDown } from 'lucide-react';

interface KPICardProps {
  label: string;
  value: string;
  change: number;
  icon: LucideIcon;
}

export default function KPICard({ label, value, change, icon: Icon }: KPICardProps) {
  const positive = change >= 0;

  return (
    <div className="bg-white dark:bg-gray-900 rounded-xl border border-gray-200 dark:border-gray-800 p-5 hover:shadow-md transition-shadow">
      <div className="flex items-center justify-between mb-3">
        <span className="text-sm font-medium text-gray-500 dark:text-gray-400">{label}</span>
        <div className="p-2 rounded-lg bg-brand-50 dark:bg-brand-900/30">
          <Icon className="w-4 h-4 text-brand-600 dark:text-brand-400" />
        </div>
      </div>
      <div className="text-2xl font-bold text-gray-900 dark:text-white mb-1">{value}</div>
      <div className={`flex items-center gap-1 text-sm ${positive ? 'text-green-600' : 'text-red-600'}`}>
        {positive ? <TrendingUp className="w-4 h-4" /> : <TrendingDown className="w-4 h-4" />}
        <span>{positive ? '+' : ''}{change}% vs last period</span>
      </div>
    </div>
  );
}
