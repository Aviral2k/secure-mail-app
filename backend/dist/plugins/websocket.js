"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.websocketPlugin = websocketPlugin;
const ws_1 = require("ws");
// Map to store active connections: userId -> WebSocket
const clients = new Map();
async function websocketPlugin(server) {
    server.get('/ws', { websocket: true }, (connection, req) => {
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
    server.decorate('notifyUser', (userId, payload) => {
        const client = clients.get(userId);
        if (client && client.readyState === ws_1.WebSocket.OPEN) {
            client.send(JSON.stringify(payload));
        }
    });
}
