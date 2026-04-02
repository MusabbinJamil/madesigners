import { AlertTriangle, TrendingDown, CheckCircle } from 'lucide-react';

interface NotificationDropdownProps {
  onClose: () => void;
}

const mockAlerts = [
  {
    id: '1',
    type: 'budget_warning',
    message: 'Summer Brand Refresh has spent 71% of its budget',
    time: '2 min ago',
    read: false,
    icon: AlertTriangle,
    color: 'text-yellow-500',
  },
  {
    id: '2',
    type: 'performance_drop',
    message: 'Brand Awareness Push CTR dropped below 2%',
    time: '15 min ago',
    read: false,
    icon: TrendingDown,
    color: 'text-red-500',
  },
  {
    id: '3',
    type: 'goal_reached',
    message: 'Enterprise SaaS Campaign hit conversion target',
    time: '1 hr ago',
    read: false,
    icon: CheckCircle,
    color: 'text-green-500',
  },
  {
    id: '4',
    type: 'budget_warning',
    message: 'App Install Drive is 48% through its budget',
    time: '3 hr ago',
    read: true,
    icon: AlertTriangle,
    color: 'text-yellow-500',
  },
];

export default function NotificationDropdown({ onClose }: NotificationDropdownProps) {
  return (
    <>
      <div className="fixed inset-0 z-40" onClick={onClose} />
      <div className="absolute right-0 top-full mt-2 w-80 bg-white dark:bg-gray-900 rounded-xl border border-gray-200 dark:border-gray-800 shadow-lg z-50 overflow-hidden">
        <div className="px-4 py-3 border-b border-gray-200 dark:border-gray-800 flex items-center justify-between">
          <h3 className="text-sm font-semibold text-gray-900 dark:text-white">Notifications</h3>
          <button className="text-xs text-brand-600 hover:text-brand-700">Mark all read</button>
        </div>
        <div className="max-h-80 overflow-y-auto divide-y divide-gray-100 dark:divide-gray-800">
          {mockAlerts.map((alert) => (
            <div
              key={alert.id}
              className={`px-4 py-3 flex gap-3 hover:bg-gray-50 dark:hover:bg-gray-800/50 transition-colors ${
                !alert.read ? 'bg-brand-50/50 dark:bg-brand-900/10' : ''
              }`}
            >
              <alert.icon className={`w-5 h-5 mt-0.5 shrink-0 ${alert.color}`} />
              <div className="flex-1 min-w-0">
                <p className="text-sm text-gray-700 dark:text-gray-300">{alert.message}</p>
                <p className="text-xs text-gray-400 mt-0.5">{alert.time}</p>
              </div>
              {!alert.read && <span className="w-2 h-2 mt-2 rounded-full bg-brand-600 shrink-0" />}
            </div>
          ))}
        </div>
      </div>
    </>
  );
}
