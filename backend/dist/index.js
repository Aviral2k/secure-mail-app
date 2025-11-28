"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const fastify_1 = __importDefault(require("fastify"));
const cors_1 = __importDefault(require("@fastify/cors"));
const helmet_1 = __importDefault(require("@fastify/helmet"));
const websocket_1 = __importDefault(require("@fastify/websocket"));
const fastify_type_provider_zod_1 = require("fastify-type-provider-zod");
const server = (0, fastify_1.default)({
    logger: true
});
// Security & Utilities
server.register(cors_1.default, {
    origin: '*', // In production, lock this down to the frontend domain
    methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS']
});
const auth_1 = require("./routes/auth");
const mail_1 = require("./routes/mail");
// ... (previous code)
const websocket_2 = require("./plugins/websocket");
// ... (previous code)
server.register(helmet_1.default);
server.register(websocket_1.default);
server.register(websocket_2.websocketPlugin);
// Routes
server.register(auth_1.authRoutes, { prefix: '/api/auth' });
server.register(mail_1.mailRoutes, { prefix: '/api/mail' });
// Zod Validation
// ... (rest of code)
server.setValidatorCompiler(fastify_type_provider_zod_1.validatorCompiler);
server.setSerializerCompiler(fastify_type_provider_zod_1.serializerCompiler);
// Health Check
server.get('/health', async () => {
    return { status: 'ok', timestamp: new Date().toISOString() };
});
const start = async () => {
    try {
        await server.listen({ port: 3001, host: '0.0.0.0' });
        console.log('Server running on http://localhost:3001');
    }
    catch (err) {
        server.log.error(err);
        process.exit(1);
    }
};
start();
