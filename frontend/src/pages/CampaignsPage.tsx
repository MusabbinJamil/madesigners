import { useState, useEffect, useMemo } from 'react';
import { Search, ArrowUpDown, Plus } from 'lucide-react';
import StatusBadge from '../components/dashboard/StatusBadge';
import { formatCurrency, formatDate } from '../utils/formatters';
import AddCampaignModal from '../components/campaigns/AddCampaignModal';
import ActionMenu from '../components/ui/ActionMenu';
import { useAuth } from '../context/AuthContext';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:3001';

interface Campaign {
  id: string;
  name: string;
  client: string;
  status: string;
  budget: number;
  spend: number;
  impressions: number;
  clicks: number;
  conversions: number;
  roas?: number;
  ctr?: number;
  start_date?: string;
  end_date?: string;
  startDate?: string;
  endDate?: string;
}

type SortKey = 'name' | 'client' | 'budget' | 'spend' | 'roas' | 'status';

export default function CampaignsPage() {
  const { token } = useAuth();
  const [campaigns, setCampaigns] = useState<Campaign[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [sortKey, setSortKey] = useState<SortKey>('name');
  const [sortAsc, setSortAsc] = useState(true);
  const [modalOpen, setModalOpen] = useState(false);

  const fetchCampaigns = async () => {
    try {
      const res = await fetch(`${API_URL}/campaigns?limit=100`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      if (res.ok) {
        const json = await res.json();
        setCampaigns(json.data || []);
      }
    } catch {
      // API unavailable
    }
    setLoading(false);
  };

  useEffect(() => { fetchCampaigns(); }, [token]);

  const clients = useMemo(
    () => [...new Set(campaigns.map((c) => c.client))],
    [campaigns]
  );

  const getRoas = (c: Campaign) => {
    if (c.roas != null) return c.roas;
    if (c.spend > 0 && c.conversions > 0) return parseFloat((c.conversions / (c.spend / 1000)).toFixed(1));
    return 0;
  };

  const getStartDate = (c: Campaign) => c.start_date || c.startDate || '';
  const getEndDate = (c: Campaign) => c.end_date || c.endDate || '';

  const filtered = campaigns
    .filter((c) => {
      const matchSearch =
        c.name.toLowerCase().includes(search.toLowerCase()) ||
        c.client.toLowerCase().includes(search.toLowerCase());
      const matchStatus = statusFilter === 'all' || c.status === statusFilter;
      return matchSearch && matchStatus;
    })
    .sort((a, b) => {
      let av: string | number, bv: string | number;
      if (sortKey === 'roas') { av = getRoas(a); bv = getRoas(b); }
      else { av = a[sortKey]; bv = b[sortKey]; }
      const cmp = typeof av === 'string' ? av.localeCompare(bv as string) : (av as number) - (bv as number);
      return sortAsc ? cmp : -cmp;
    });

  const toggleSort = (key: SortKey) => {
    if (sortKey === key) setSortAsc(!sortAsc);
    else { setSortKey(key); setSortAsc(true); }
  };

  const handleAddCampaign = async (campaign: Campaign) => {
    try {
      const res = await fetch(`${API_URL}/campaigns`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          name: campaign.name,
          client: campaign.client,
          status: campaign.status,
          budget: campaign.budget,
          spend: 0,
          start_date: campaign.startDate || campaign.start_date || null,
          end_date: campaign.endDate || campaign.end_date || null,
        }),
      });
      if (res.ok) {
        fetchCampaigns();
      }
    } catch {
      // API unavailable
    }
  };

  const handleDelete = async (id: string) => {
    try {
      const res = await fetch(`${API_URL}/campaigns/${id}`, {
        method: 'DELETE',
        headers: { Authorization: `Bearer ${token}` },
      });
      if (res.ok || res.status === 204) {
        setCampaigns((prev) => prev.filter((c) => c.id !== id));
      }
    } catch {
      // API unavailable
    }
  };

  const statuses = ['all', 'active', 'paused', 'completed', 'draft'];

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="text-gray-500 dark:text-gray-400">Loading campaigns...</div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold text-gray-900 dark:text-white">Campaigns</h1>
        <button
          onClick={() => setModalOpen(true)}
          className="flex items-center gap-2 px-4 py-2 text-sm font-medium rounded-lg bg-brand-600 text-white hover:bg-brand-700 transition-colors"
        >
          <Plus className="w-4 h-4" />
          Add Campaign
        </button>
      </div>

      <div className="bg-white dark:bg-gray-900 rounded-xl border border-gray-200 dark:border-gray-800">
        <div className="p-4 border-b border-gray-200 dark:border-gray-800 flex flex-col sm:flex-row gap-3">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
            <input
              type="text"
              placeholder="Search campaigns..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full pl-9 pr-3 py-2 text-sm rounded-lg border border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-800 text-gray-900 dark:text-white focus:ring-2 focus:ring-brand-500 focus:border-brand-500"
            />
          </div>
          <div className="flex gap-1">
            {statuses.map((s) => (
              <button
                key={s}
                onClick={() => setStatusFilter(s)}
                className={`px-3 py-1.5 text-xs font-medium rounded-lg capitalize transition-colors ${
                  statusFilter === s
                    ? 'bg-brand-600 text-white'
                    : 'bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-400 hover:bg-gray-200 dark:hover:bg-gray-700'
                }`}
              >
                {s}
              </button>
            ))}
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-gray-200 dark:border-gray-800">
                {([
                  ['name', 'Campaign'],
                  ['client', 'Client'],
                  ['status', 'Status'],
                  ['budget', 'Budget'],
                  ['spend', 'Spend'],
                  ['roas', 'ROAS'],
                ] as [SortKey, string][]).map(([key, label]) => (
                  <th
                    key={key}
                    onClick={() => toggleSort(key)}
                    className="px-4 py-3 text-left font-medium text-gray-500 dark:text-gray-400 cursor-pointer hover:text-gray-700 dark:hover:text-gray-200"
                  >
                    <span className="flex items-center gap-1">
                      {label}
                      <ArrowUpDown className="w-3 h-3" />
                    </span>
                  </th>
                ))}
                <th className="px-4 py-3 text-left font-medium text-gray-500 dark:text-gray-400">Dates</th>
                <th className="px-4 py-3 w-10"></th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((c) => (
                <tr
                  key={c.id}
                  className="border-b border-gray-100 dark:border-gray-800 hover:bg-gray-50 dark:hover:bg-gray-800/50 transition-colors"
                >
                  <td className="px-4 py-3 font-medium text-gray-900 dark:text-white">{c.name}</td>
                  <td className="px-4 py-3 text-gray-600 dark:text-gray-400">{c.client}</td>
                  <td className="px-4 py-3"><StatusBadge status={c.status} /></td>
                  <td className="px-4 py-3 text-gray-900 dark:text-white">{formatCurrency(c.budget)}</td>
                  <td className="px-4 py-3 text-gray-900 dark:text-white">{formatCurrency(c.spend)}</td>
                  <td className="px-4 py-3 font-semibold text-gray-900 dark:text-white">{getRoas(c)}x</td>
                  <td className="px-4 py-3 text-gray-500 dark:text-gray-400 text-xs">
                    {getStartDate(c) ? formatDate(getStartDate(c)) : '—'} — {getEndDate(c) ? formatDate(getEndDate(c)) : '—'}
                  </td>
                  <td className="px-4 py-3">
                    <ActionMenu onDelete={() => handleDelete(c.id)} />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {filtered.length === 0 && (
          <div className="p-8 text-center text-gray-500 dark:text-gray-400">No campaigns found.</div>
        )}
      </div>

      <AddCampaignModal
        open={modalOpen}
        onClose={() => setModalOpen(false)}
        onAdd={handleAddCampaign}
        clients={clients}
      />
    </div>
  );
}
