import { DollarSign, Eye, MousePointerClick, Target, TrendingUp, Percent, BarChart3 } from 'lucide-react';
import KPICard from './KPICard';
import campaigns from '../../data/campaigns.json';
import { formatCurrency, formatNumber, formatPercent } from '../../utils/formatters';

export default function KPIGrid() {
  const activeCampaigns = campaigns.filter((c) => c.status === 'active');
  const totalBudget = activeCampaigns.reduce((s, c) => s + c.budget, 0);
  const totalSpend = activeCampaigns.reduce((s, c) => s + c.spend, 0);
  const totalImpressions = activeCampaigns.reduce((s, c) => s + c.impressions, 0);
  const totalClicks = activeCampaigns.reduce((s, c) => s + c.clicks, 0);
  const totalConversions = activeCampaigns.reduce((s, c) => s + c.conversions, 0);
  const avgCtr = totalImpressions > 0 ? (totalClicks / totalImpressions) * 100 : 0;
  const avgRoas = activeCampaigns.length > 0
    ? activeCampaigns.reduce((s, c) => s + c.roas, 0) / activeCampaigns.length
    : 0;

  const kpis = [
    { label: 'Total Budget', value: formatCurrency(totalBudget), change: 12.5, icon: DollarSign },
    { label: 'Total Spend', value: formatCurrency(totalSpend), change: 8.3, icon: TrendingUp },
    { label: 'Impressions', value: formatNumber(totalImpressions), change: 15.2, icon: Eye },
    { label: 'Clicks', value: formatNumber(totalClicks), change: 9.7, icon: MousePointerClick },
    { label: 'Conversions', value: formatNumber(totalConversions), change: 11.4, icon: Target },
    { label: 'Avg CTR', value: formatPercent(avgCtr), change: -0.3, icon: Percent },
    { label: 'Avg ROAS', value: `${avgRoas.toFixed(1)}x`, change: 5.8, icon: BarChart3 },
  ];

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 xl:grid-cols-7 gap-4">
      {kpis.map((kpi) => (
        <KPICard key={kpi.label} {...kpi} />
      ))}
    </div>
  );
}
