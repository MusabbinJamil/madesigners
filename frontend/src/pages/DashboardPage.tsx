import { useState } from 'react';
import KPIGrid from '../components/dashboard/KPIGrid';
import PerformanceChart from '../components/dashboard/PerformanceChart';
import CampaignTable from '../components/dashboard/CampaignTable';
import DateRangePicker from '../components/dashboard/DateRangePicker';

export default function DashboardPage() {
  const [dateRange, setDateRange] = useState<{ from: Date; to: Date }>(() => {
    const to = new Date();
    const from = new Date();
    from.setDate(from.getDate() - 30);
    return { from, to };
  });

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-gray-900 dark:text-white">Campaign Dashboard</h1>
          <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">
            Overview of all active campaigns and performance metrics
          </p>
        </div>
        <DateRangePicker onRangeChange={(from, to) => setDateRange({ from, to })} />
      </div>

      <KPIGrid />
      <PerformanceChart from={dateRange.from} to={dateRange.to} />
      <CampaignTable />
    </div>
  );
}
