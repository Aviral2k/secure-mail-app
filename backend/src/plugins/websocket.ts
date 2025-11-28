
import { FastifyInstance } from 'fastify';
import { WebSocket } from 'ws';

// Map to store active connections: userId -> WebSocket
const clients = new Map<string, WebSocket>();

export async function websocketPlugin(server: FastifyInstance) {
    server.get('/ws', { websocket: true }, (connection: any, req) => {
        const socket = connection.socket;

        // Simple auth via query param for prototype (use JWT in production)
        // url: ws://localhost:3001/ws?userId=123
        const url = new URL(req.url || '', `http://${req.headers.host}`);
        const userId = url.searchParams.get('userId');

        if (!userId) {
            socket.close(1008, 'UserId required');
            return;
        }

        clients.set(userId, socket);
        server.log.info(`User ${userId} connected via WebSocket`);

        socket.on('close', () => {
            clients.delete(userId);
            server.log.info(`User ${userId} disconnected`);
        });
    });

    // Expose a method to notify users
    server.decorate('notifyUser', (userId: string, payload: any) => {
        const client = clients.get(userId);
        if (client && client.readyState === WebSocket.OPEN) {
            client.send(JSON.stringify(payload));
        }
    });
}

declare module 'fastify' {
    interface FastifyInstance {
        notifyUser: (userId: string, payload: any) => void;
    }
}
