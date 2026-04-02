import { useState, useEffect } from 'react';
import { Users, Plus } from 'lucide-react';
import AddClientModal from '../components/clients/AddClientModal';
import ActionMenu from '../components/ui/ActionMenu';
import { useAuth } from '../context/AuthContext';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:3001';

interface Client {
  id: string;
  name: string;
  industry: string | null;
  contact_email: string | null;
  website: string | null;
  campaigns: number;
  active_campaigns: number;
  total_budget: number;
  total_spend: number;
}

export default function ClientsPage() {
  const { token } = useAuth();
  const [clients, setClients] = useState<Client[]>([]);
  const [loading, setLoading] = useState(true);
  const [modalOpen, setModalOpen] = useState(false);

  const fetchClients = async () => {
    try {
      const res = await fetch(`${API_URL}/clients`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      if (res.ok) {
        const data = await res.json();
        setClients(data);
      }
    } catch {
      // API unavailable
    }
    setLoading(false);
  };

  useEffect(() => { fetchClients(); }, [token]);

  const handleAdd = async (data: { name: string; industry: string; contactEmail: string; website: string }) => {
    try {
      const res = await fetch(`${API_URL}/clients`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify(data),
      });
      if (res.ok) {
        fetchClients();
      }
    } catch {
      // API unavailable
    }
  };

  const handleDelete = async (id: string) => {
    try {
      const res = await fetch(`${API_URL}/clients/${id}`, {
        method: 'DELETE',
        headers: { Authorization: `Bearer ${token}` },
      });
      if (res.ok || res.status === 204) {
        setClients((prev) => prev.filter((c) => c.id !== id));
      }
    } catch {
      // API unavailable
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="text-gray-500 dark:text-gray-400">Loading clients...</div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold text-gray-900 dark:text-white">Clients</h1>
        <button
          onClick={() => setModalOpen(true)}
          className="flex items-center gap-2 px-4 py-2 text-sm font-medium rounded-lg bg-brand-600 text-white hover:bg-brand-700 transition-colors"
        >
          <Plus className="w-4 h-4" />
          Add Client
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5">
        {clients.map((client) => (
          <div
            key={client.id}
            className="bg-white dark:bg-gray-900 rounded-xl border border-gray-200 dark:border-gray-800 p-5 hover:shadow-md transition-shadow"
          >
            <div className="flex items-start justify-between mb-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-brand-100 dark:bg-brand-900/40 flex items-center justify-center">
                  <Users className="w-5 h-5 text-brand-600 dark:text-brand-400" />
                </div>
                <div>
                  <h3 className="font-semibold text-gray-900 dark:text-white">{client.name}</h3>
                  <p className="text-sm text-gray-500 dark:text-gray-400">
                    {Number(client.active_campaigns)} active campaign{Number(client.active_campaigns) !== 1 ? 's' : ''}
                  </p>
                </div>
              </div>
              <ActionMenu onDelete={() => handleDelete(client.id)} />
            </div>

            <div className="grid grid-cols-2 gap-4 pt-4 border-t border-gray-100 dark:border-gray-800">
              <div>
                <p className="text-xs text-gray-500 dark:text-gray-400">Total Budget</p>
                <p className="text-sm font-semibold text-gray-900 dark:text-white">
                  ${Number(client.total_budget).toLocaleString()}
                </p>
              </div>
              <div>
                <p className="text-xs text-gray-500 dark:text-gray-400">Total Spend</p>
                <p className="text-sm font-semibold text-gray-900 dark:text-white">
                  ${Number(client.total_spend).toLocaleString()}
                </p>
              </div>
              <div>
                <p className="text-xs text-gray-500 dark:text-gray-400">Campaigns</p>
                <p className="text-sm font-semibold text-gray-900 dark:text-white">{Number(client.campaigns)}</p>
              </div>
              <div>
                <p className="text-xs text-gray-500 dark:text-gray-400">Budget Used</p>
                <p className="text-sm font-semibold text-gray-900 dark:text-white">
                  {Number(client.total_budget) > 0 ? ((Number(client.total_spend) / Number(client.total_budget)) * 100).toFixed(0) : 0}%
                </p>
              </div>
            </div>
          </div>
        ))}
      </div>

      {clients.length === 0 && (
        <div className="p-8 text-center text-gray-500 dark:text-gray-400">No clients yet. Add one to get started.</div>
      )}

      <AddClientModal open={modalOpen} onClose={() => setModalOpen(false)} onAdd={handleAdd} />
    </div>
  );
}
