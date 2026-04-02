// OPTIMIZED COMPONENT — Performance issues resolved
// Fixes: React.memo, useMemo, useCallback

import { useState, useMemo, useCallback, memo } from 'react';

interface Campaign {
  id: string;
  name: string;
  spend: number;
  impressions: number;
}

// FIX 3: Wrap in React.memo — only re-renders when props actually change
const CampaignRow = memo(function CampaignRow({
  campaign,
  onSelect,
}: {
  campaign: Campaign;
  onSelect: (id: string) => void;
}) {
  console.log(`Rendering CampaignRow: ${campaign.name}`);
  return (
    <tr onClick={() => onSelect(campaign.id)}>
      <td>{campaign.name}</td>
      <td>${campaign.spend.toLocaleString()}</td>
      <td>{campaign.impressions.toLocaleString()}</td>
    </tr>
  );
});

export default function OptimizedComponent({ campaigns }: { campaigns: Campaign[] }) {
  const [selected, setSelected] = useState<string | null>(null);
  const [filter, setFilter] = useState('');

  // FIX 1: useMemo — only recalculate when campaigns array changes
  const totalSpend = useMemo(
    () => campaigns.reduce((sum, c) => sum + c.spend, 0),
    [campaigns]
  );
  const totalImpressions = useMemo(
    () => campaigns.reduce((sum, c) => sum + c.impressions, 0),
    [campaigns]
  );

  // FIX 2: useMemo — only re-filter when campaigns or filter changes
  const filtered = useMemo(
    () =>
      campaigns.filter((c) =>
        c.name.toLowerCase().includes(filter.toLowerCase())
      ),
    [campaigns, filter]
  );

  // FIX 3: useCallback — stable function reference across renders
  const handleSelect = useCallback((id: string) => {
    setSelected(id);
  }, []);

  return (
    <div>
      <h2>Total Spend: ${totalSpend.toLocaleString()}</h2>
      <h2>Total Impressions: {totalImpressions.toLocaleString()}</h2>

      <input
        value={filter}
        onChange={(e) => setFilter(e.target.value)}
        placeholder="Filter..."
      />

      <table>
        <tbody>
          {filtered.map((c) => (
            <CampaignRow
              key={c.id}
              campaign={c}
              onSelect={handleSelect}
            />
          ))}
        </tbody>
      </table>

      {selected && <p>Selected: {selected}</p>}
    </div>
  );
}
