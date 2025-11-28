
import { FastifyInstance } from 'fastify';
import { ZodTypeProvider } from 'fastify-type-provider-zod';
import { z } from 'zod';
import { db } from '../db';
import { users } from '../db/schema';
import { generateKeyPair, hashPassword, verifyPassword } from '../lib/crypto';
import { eq } from 'drizzle-orm';

export async function authRoutes(app: FastifyInstance) {
    const server = app.withTypeProvider<ZodTypeProvider>();

    server.post(
        '/register',
        {
            schema: {
                body: z.object({
                    username: z.string().min(3),
                    password: z.string().min(8),
                }),
            },
        },
        async (request, reply) => {
            const { username, password } = request.body;

            // Check if user exists
            const existingUser = await db.select().from(users).where(eq(users.username, username)).limit(1);
            if (existingUser.length > 0) {
                return reply.status(409).send({ error: 'Username taken' });
            }

            // Generate keys and hash password
            const keys = generateKeyPair();
            const passwordHash = await hashPassword(password);

            // Create user
            const [newUser] = await db.insert(users).values({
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
        }
    );

    server.post(
        '/login',
        {
            schema: {
                body: z.object({
                    username: z.string(),
                    password: z.string(),
                }),
            },
        },
        async (request, reply) => {
            const { username, password } = request.body;

            const [user] = await db.select().from(users).where(eq(users.username, username)).limit(1);
            if (!user) {
                return reply.status(401).send({ error: 'Invalid credentials' });
            }

            const isValid = await verifyPassword(user.passwordHash, password);
            if (!isValid) {
                return reply.status(401).send({ error: 'Invalid credentials' });
            }

            return {
                token: 'mock-jwt-token', // In production, use fastify-jwt
                user: { id: user.id, username: user.username, publicKey: user.publicKey }
            };
        }
    );
}
