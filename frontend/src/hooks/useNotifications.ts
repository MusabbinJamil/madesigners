import { useEffect, useState, useCallback } from 'react';
import { io, type Socket } from 'socket.io-client';

export interface Alert {
  id: string;
  campaign_id: string;
  type: string;
  message: string;
  threshold_value: number;
  actual_value: number;
  is_read: boolean;
  created_at: string;
}

const SOCKET_URL = 'http://localhost:3001';

export function useNotifications() {
  const [alerts, setAlerts] = useState<Alert[]>([]);
  const [socket, setSocket] = useState<Socket | null>(null);
  const [connected, setConnected] = useState(false);

  useEffect(() => {
    const s = io(SOCKET_URL, { transports: ['websocket'] });
    setSocket(s);

    s.on('connect', () => setConnected(true));
    s.on('disconnect', () => setConnected(false));

    s.on('new_alert', (alert: Alert) => {
      setAlerts((prev) => [alert, ...prev]);
    });

    return () => {
      s.disconnect();
    };
  }, []);

  const markRead = useCallback(
    (alertId: string) => {
      socket?.emit('mark_read', alertId);
      setAlerts((prev) =>
        prev.map((a) => (a.id === alertId ? { ...a, is_read: true } : a))
      );
    },
    [socket]
  );

  const unreadCount = alerts.filter((a) => !a.is_read).length;

  return { alerts, unreadCount, connected, markRead };
}
