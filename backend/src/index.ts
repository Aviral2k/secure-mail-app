import Fastify from 'fastify';
import cors from '@fastify/cors';
import helmet from '@fastify/helmet';
import websocket from '@fastify/websocket';
import { serializerCompiler, validatorCompiler } from 'fastify-type-provider-zod';

const server = Fastify({
    logger: true
});

// Security & Utilities
server.register(cors, {
    origin: '*', // In production, lock this down to the frontend domain
    methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS']
});
import { authRoutes } from './routes/auth';
import { mailRoutes } from './routes/mail';

// ... (previous code)

import { websocketPlugin } from './plugins/websocket';

// ... (previous code)

server.register(helmet);
server.register(websocket);
server.register(websocketPlugin);

// Routes
server.register(authRoutes, { prefix: '/api/auth' });
server.register(mailRoutes, { prefix: '/api/mail' });

// Zod Validation
// ... (rest of code)
server.setValidatorCompiler(validatorCompiler);
server.setSerializerCompiler(serializerCompiler);

// Health Check
server.get('/health', async () => {
    return { status: 'ok', timestamp: new Date().toISOString() };
});

const start = async () => {
    try {
        await server.listen({ port: 3001, host: '0.0.0.0' });
        console.log('Server running on http://localhost:3001');
    } catch (err) {
        server.log.error(err);
        process.exit(1);
    }
};

start();
