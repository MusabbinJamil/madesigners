import { Server as SocketIOServer } from 'socket.io';
import type { Server as HTTPServer } from 'http';
import { startAlertEngine } from './alertEngine.js';

export function setupSocketServer(httpServer: HTTPServer) {
  const io = new SocketIOServer(httpServer, {
    cors: {
      origin: process.env.CORS_ORIGIN || 'http://localhost:5173',
      methods: ['GET', 'POST'],
    },
  });

  io.on('connection', (socket) => {
    console.log(`Client connected: ${socket.id}`);

    socket.on('mark_read', (alertId: string) => {
      console.log(`Alert ${alertId} marked as read`);
      // In production, update DB here
    });

    socket.on('disconnect', () => {
      console.log(`Client disconnected: ${socket.id}`);
    });
  });

  // Start the alert engine that periodically checks thresholds
  startAlertEngine(io);

  return io;
}
