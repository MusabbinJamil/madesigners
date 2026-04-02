import { useState, useEffect, type FormEvent } from 'react';
import { Lock, Check, AlertCircle, Palette, Key, Trash2 } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useTheme, type Theme } from '../context/ThemeContext';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:3001';

const themes: { id: Theme; name: string; description: string; preview: { bg: string; card: string; text: string; accent: string } }[] = [
  { id: 'light', name: 'Light', description: 'Clean and bright', preview: { bg: '#f9fafb', card: '#ffffff', text: '#111827', accent: '#4f46e5' } },
  { id: 'dark', name: 'Dark', description: 'Easy on the eyes', preview: { bg: '#030712', card: '#111827', text: '#f3f4f6', accent: '#818cf8' } },
  { id: 'matrix', name: 'Matrix', description: 'Terminal hacker style', preview: { bg: '#0a0a0a', card: '#0d1a0d', text: '#00ff41', accent: '#00aa2a' } },
  { id: 'pastel', name: 'Pastel', description: 'Soft and calming', preview: { bg: '#fef7ff', card: '#ffffff', text: '#4a4458', accent: '#a78bfa' } },
];

export default function SettingsPage() {
  const { token } = useAuth();
  const { theme, setTheme } = useTheme();
  const [currentPassword, setCurrentPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState<{ type: 'success' | 'error'; text: string } | null>(null);

  // AI Integration state
  const [apiKey, setApiKey] = useState('');
  const [hasApiKey, setHasApiKey] = useState(false);
  const [aiLoading, setAiLoading] = useState(false);
  const [aiMessage, setAiMessage] = useState<{ type: 'success' | 'error'; text: string } | null>(null);

  useEffect(() => {
    if (!token) return;
    fetch(`${API_URL}/settings`, {
      headers: { Authorization: `Bearer ${token}` },
    })
      .then((r) => r.json())
      .then((data) => setHasApiKey(data.hasApiKey))
      .catch(() => {});
  }, [token]);

  const handleChangePassword = async (e: FormEvent) => {
    e.preventDefault();
    setMessage(null);

    if (newPassword !== confirmPassword) {
      setMessage({ type: 'error', text: 'New passwords do not match' });
      return;
    }

    if (newPassword.length < 6) {
      setMessage({ type: 'error', text: 'New password must be at least 6 characters' });
      return;
    }

    setLoading(true);
    try {
      const res = await fetch(`${API_URL}/auth/password`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({ currentPassword, newPassword }),
      });

      if (res.ok) {
        setMessage({ type: 'success', text: 'Password changed successfully' });
        setCurrentPassword('');
        setNewPassword('');
        setConfirmPassword('');
      } else {
        const data = await res.json();
        setMessage({ type: 'error', text: data.error || 'Failed to change password' });
      }
    } catch {
      setMessage({ type: 'error', text: 'Network error. Is the server running?' });
    }
    setLoading(false);
  };

  const handleSaveApiKey = async () => {
    setAiMessage(null);
    if (!apiKey.trim()) return;
    setAiLoading(true);
    try {
      const res = await fetch(`${API_URL}/settings/api-key`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({ apiKey }),
      });
      if (res.ok) {
        setHasApiKey(true);
        setApiKey('');
        setAiMessage({ type: 'success', text: 'API key saved successfully' });
      } else {
        const data = await res.json();
        setAiMessage({ type: 'error', text: data.error || 'Failed to save API key' });
      }
    } catch {
      setAiMessage({ type: 'error', text: 'Network error' });
    }
    setAiLoading(false);
  };

  const handleRemoveApiKey = async () => {
    setAiMessage(null);
    setAiLoading(true);
    try {
      await fetch(`${API_URL}/settings/api-key`, {
        method: 'DELETE',
        headers: { Authorization: `Bearer ${token}` },
      });
      setHasApiKey(false);
      setAiMessage({ type: 'success', text: 'API key removed' });
    } catch {
      setAiMessage({ type: 'error', text: 'Network error' });
    }
    setAiLoading(false);
  };

  return (
    <div className="max-w-2xl mx-auto space-y-8">
      <h1 className="text-2xl font-bold text-gray-900 dark:text-white">Settings</h1>

      {/* Appearance Section */}
      <div className="bg-white dark:bg-gray-900 rounded-xl border border-gray-200 dark:border-gray-800 p-6">
        <div className="flex items-center gap-2 mb-4">
          <Palette className="w-5 h-5 text-gray-500 dark:text-gray-400" />
          <h2 className="text-lg font-semibold text-gray-900 dark:text-white">Appearance</h2>
        </div>
        <p className="text-sm text-gray-500 dark:text-gray-400 mb-6">Choose your preferred theme</p>

        <div className="grid grid-cols-2 gap-4">
          {themes.map((t) => (
            <button
              key={t.id}
              onClick={() => setTheme(t.id)}
              className={`relative rounded-xl border-2 p-3 text-left transition-all ${
                theme === t.id
                  ? 'border-brand-500 ring-2 ring-brand-500/20'
                  : 'border-gray-200 dark:border-gray-700 hover:border-gray-300 dark:hover:border-gray-600'
              }`}
            >
              {/* Theme preview */}
              <div className="rounded-lg overflow-hidden mb-3 border border-gray-200 dark:border-gray-700">
                <div style={{ backgroundColor: t.preview.bg }} className="p-2 space-y-1.5">
                  <div className="flex gap-1.5">
                    <div style={{ backgroundColor: t.preview.accent }} className="w-2 h-2 rounded-full" />
                    <div style={{ backgroundColor: t.preview.accent, opacity: 0.5 }} className="w-6 h-1.5 rounded mt-0.5" />
                  </div>
                  <div style={{ backgroundColor: t.preview.card }} className="rounded p-1.5 space-y-1">
                    <div style={{ backgroundColor: t.preview.text, opacity: 0.8 }} className="w-16 h-1.5 rounded" />
                    <div style={{ backgroundColor: t.preview.text, opacity: 0.4 }} className="w-24 h-1 rounded" />
                    <div style={{ backgroundColor: t.preview.accent }} className="w-10 h-2 rounded mt-1" />
                  </div>
                </div>
              </div>
              <p className="text-sm font-medium text-gray-900 dark:text-white">{t.name}</p>
              <p className="text-xs text-gray-500 dark:text-gray-400">{t.description}</p>
              {theme === t.id && (
                <div className="absolute top-2 right-2 w-5 h-5 rounded-full bg-brand-600 flex items-center justify-center">
                  <Check className="w-3 h-3 text-white" />
                </div>
              )}
            </button>
          ))}
        </div>
      </div>

      {/* Security Section */}
      <div className="bg-white dark:bg-gray-900 rounded-xl border border-gray-200 dark:border-gray-800 p-6">
        <div className="flex items-center gap-2 mb-4">
          <Lock className="w-5 h-5 text-gray-500 dark:text-gray-400" />
          <h2 className="text-lg font-semibold text-gray-900 dark:text-white">Security</h2>
        </div>
        <p className="text-sm text-gray-500 dark:text-gray-400 mb-6">Change your account password</p>

        {message && (
          <div
            className={`mb-4 p-3 rounded-lg flex items-center gap-2 text-sm ${
              message.type === 'success'
                ? 'bg-green-50 dark:bg-green-900/20 text-green-700 dark:text-green-400'
                : 'bg-red-50 dark:bg-red-900/20 text-red-700 dark:text-red-400'
            }`}
          >
            {message.type === 'success' ? <Check className="w-4 h-4" /> : <AlertCircle className="w-4 h-4" />}
            {message.text}
          </div>
        )}

        <form onSubmit={handleChangePassword} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
              Current Password
            </label>
            <input
              type="password"
              value={currentPassword}
              onChange={(e) => setCurrentPassword(e.target.value)}
              required
              className="w-full px-3 py-2 text-sm rounded-lg border border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-800 text-gray-900 dark:text-white focus:ring-2 focus:ring-brand-500 focus:border-brand-500"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
              New Password
            </label>
            <input
              type="password"
              value={newPassword}
              onChange={(e) => setNewPassword(e.target.value)}
              required
              minLength={6}
              className="w-full px-3 py-2 text-sm rounded-lg border border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-800 text-gray-900 dark:text-white focus:ring-2 focus:ring-brand-500 focus:border-brand-500"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
              Confirm New Password
            </label>
            <input
              type="password"
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              required
              minLength={6}
              className="w-full px-3 py-2 text-sm rounded-lg border border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-800 text-gray-900 dark:text-white focus:ring-2 focus:ring-brand-500 focus:border-brand-500"
            />
          </div>
          <div className="flex justify-end pt-2">
            <button
              type="submit"
              disabled={loading}
              className="px-5 py-2 text-sm font-medium rounded-lg bg-brand-600 text-white hover:bg-brand-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
            >
              {loading ? 'Changing...' : 'Change Password'}
            </button>
          </div>
        </form>
      </div>

      {/* AI Integration Section */}
      <div className="bg-white dark:bg-gray-900 rounded-xl border border-gray-200 dark:border-gray-800 p-6">
        <div className="flex items-center gap-2 mb-4">
          <Key className="w-5 h-5 text-gray-500 dark:text-gray-400" />
          <h2 className="text-lg font-semibold text-gray-900 dark:text-white">AI Integration</h2>
        </div>
        <p className="text-sm text-gray-500 dark:text-gray-400 mb-6">
          Connect your OpenAI API key to use real AI-generated creative directions in the Brief Builder.
        </p>

        {aiMessage && (
          <div
            className={`mb-4 p-3 rounded-lg flex items-center gap-2 text-sm ${
              aiMessage.type === 'success'
                ? 'bg-green-50 dark:bg-green-900/20 text-green-700 dark:text-green-400'
                : 'bg-red-50 dark:bg-red-900/20 text-red-700 dark:text-red-400'
            }`}
          >
            {aiMessage.type === 'success' ? <Check className="w-4 h-4" /> : <AlertCircle className="w-4 h-4" />}
            {aiMessage.text}
          </div>
        )}

        <div className="flex items-center gap-2 mb-4">
          <div className={`w-2 h-2 rounded-full ${hasApiKey ? 'bg-green-500' : 'bg-gray-400'}`} />
          <span className="text-sm text-gray-600 dark:text-gray-400">
            {hasApiKey ? 'Connected' : 'Not configured'}
          </span>
        </div>

        {hasApiKey ? (
          <div className="flex items-center gap-3">
            <div className="flex-1 px-3 py-2 text-sm rounded-lg border border-gray-300 dark:border-gray-700 bg-gray-50 dark:bg-gray-800 text-gray-500 dark:text-gray-400">
              sk-...****
            </div>
            <button
              onClick={handleRemoveApiKey}
              disabled={aiLoading}
              className="flex items-center gap-1.5 px-3 py-2 text-sm font-medium rounded-lg border border-red-300 dark:border-red-800 text-red-600 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-900/20 transition-colors disabled:opacity-50"
            >
              <Trash2 className="w-4 h-4" />
              Remove
            </button>
          </div>
        ) : (
          <div className="flex gap-3">
            <input
              type="password"
              value={apiKey}
              onChange={(e) => setApiKey(e.target.value)}
              placeholder="sk-..."
              className="flex-1 px-3 py-2 text-sm rounded-lg border border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-800 text-gray-900 dark:text-white focus:ring-2 focus:ring-brand-500 focus:border-brand-500"
            />
            <button
              onClick={handleSaveApiKey}
              disabled={aiLoading || !apiKey.trim()}
              className="px-4 py-2 text-sm font-medium rounded-lg bg-brand-600 text-white hover:bg-brand-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
            >
              {aiLoading ? 'Saving...' : 'Save Key'}
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
