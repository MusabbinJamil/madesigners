// SLOW COMPONENT — Intentionally un-optimized
// Problems: re-renders on every parent render, expensive calculations on every render,
// inline function references cause child re-renders

import { useState } from 'react';

interface Campaign {
  id: string;
  name: string;
  spend: number;
  impressions: number;
}

function CampaignRow({ campaign, onSelect }: { campaign: Campaign; onSelect: (id: string) => void }) {
  console.log(`Rendering CampaignRow: ${campaign.name}`); // logs on EVERY parent render
  return (
    <tr onClick={() => onSelect(campaign.id)}>
      <td>{campaign.name}</td>
      <td>${campaign.spend.toLocaleString()}</td>
      <td>{campaign.impressions.toLocaleString()}</td>
    </tr>
  );
}

export default function SlowComponent({ campaigns }: { campaigns: Campaign[] }) {
  const [selected, setSelected] = useState<string | null>(null);
  const [filter, setFilter] = useState('');

  // PROBLEM 1: Expensive calculation runs on EVERY render (even when campaigns haven't changed)
  const totalSpend = campaigns.reduce((sum, c) => sum + c.spend, 0);
  const totalImpressions = campaigns.reduce((sum, c) => sum + c.impressions, 0);

  // PROBLEM 2: Filter recalculated on every render even if filter/campaigns haven't changed
  const filtered = campaigns.filter((c) =>
    c.name.toLowerCase().includes(filter.toLowerCase())
  );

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
            // PROBLEM 3: Inline arrow function creates new reference every render,
            // causing CampaignRow to re-render even if its props haven't changed
            <CampaignRow
              key={c.id}
              campaign={c}
              onSelect={(id) => setSelected(id)}
            />
          ))}
        </tbody>
      </table>

      {selected && <p>Selected: {selected}</p>}
    </div>
  );
}
