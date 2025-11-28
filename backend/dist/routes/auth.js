"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.authRoutes = authRoutes;
const zod_1 = require("zod");
const db_1 = require("../db");
const schema_1 = require("../db/schema");
const crypto_1 = require("../lib/crypto");
const drizzle_orm_1 = require("drizzle-orm");
async function authRoutes(app) {
    const server = app.withTypeProvider();
    server.post('/register', {
        schema: {
            body: zod_1.z.object({
                username: zod_1.z.string().min(3),
                password: zod_1.z.string().min(8),
            }),
        },
    }, async (request, reply) => {
        const { username, password } = request.body;
        // Check if user exists
        const existingUser = await db_1.db.select().from(schema_1.users).where((0, drizzle_orm_1.eq)(schema_1.users.username, username)).limit(1);
        if (existingUser.length > 0) {
            return reply.status(409).send({ error: 'Username taken' });
        }
        // Generate keys and hash password
        const keys = (0, crypto_1.generateKeyPair)();
        const passwordHash = await (0, crypto_1.hashPassword)(password);
        // Create user
        const [newUser] = await db_1.db.insert(schema_1.users).values({
            username,
            passwordHash,
            publicKey: keys.publicKey,
        }).returning();
        // In a real app, we would return the Secret Key to the user securely (e.g. as a downloadable file)
        // and NEVER store it on the server. For this prototype, we return it once.
        return {
            id: newUser.id,
            username: newUser.username,
            secretKey: keys.secretKey
        };
    });
    server.post('/login', {
        schema: {
            body: zod_1.z.object({
                username: zod_1.z.string(),
                password: zod_1.z.string(),
            }),
        },
    }, async (request, reply) => {
        const { username, password } = request.body;
        const [user] = await db_1.db.select().from(schema_1.users).where((0, drizzle_orm_1.eq)(schema_1.users.username, username)).limit(1);
        if (!user) {
            return reply.status(401).send({ error: 'Invalid credentials' });
        }
        const isValid = await (0, crypto_1.verifyPassword)(user.passwordHash, password);
        if (!isValid) {
            return reply.status(401).send({ error: 'Invalid credentials' });
        }
        return {
            token: 'mock-jwt-token', // In production, use fastify-jwt
            user: { id: user.id, username: user.username, publicKey: user.publicKey }
        };
    });
}
