import { FastifyInstance } from 'fastify';
import { ZodTypeProvider } from 'fastify-type-provider-zod';
import { z } from 'zod';
import { db } from '../db';
import { emails, users } from '../db/schema';
import { eq, desc } from 'drizzle-orm';

export async function mailRoutes(app: FastifyInstance) {
    const server = app.withTypeProvider<ZodTypeProvider>();

    // Send Email
    server.post(
        '/send',
        {
            schema: {
                body: z.object({
                    senderId: z.string(),
                    recipientUsername: z.string(),
                    encryptedSubject: z.string(),
                    encryptedBody: z.string(),
                }),
            },
        },
        async (request, reply) => {
            const { senderId, recipientUsername, encryptedSubject, encryptedBody } = request.body;

            // Find recipient
            const [recipient] = await db.select().from(users).where(eq(users.username, recipientUsername)).limit(1);
            if (!recipient) {
                return reply.status(404).send({ error: 'Recipient not found' });
            }

            // Store encrypted email
            const [newEmail] = await db.insert(emails).values({
                senderId,
                recipientId: String(recipient.id),
                encryptedSubject,
                encryptedBody,
            }).returning();

            // Notify via WebSocket
            server.notifyUser(recipient.uuid, { type: 'NEW_EMAIL', email: newEmail });

            return newEmail;
        }
    );

    // Get Inbox
    server.get(
        '/inbox/:userId',
        {
            schema: {
                params: z.object({
                    userId: z.string(),
                }),
            },
        },
        async (request, reply) => {
            const { userId } = request.params;

            const inbox = await db.select().from(emails)
                .where(eq(emails.recipientId, userId))
                .orderBy(desc(emails.createdAt));

            return inbox;
        }
    );

    // Toggle Star
    server.put(
        '/:emailId/star',
        {
            schema: {
                params: z.object({
                    emailId: z.string(),
                }),
                body: z.object({
                    isStarred: z.boolean(),
                }),
            },
        },
        async (request, reply) => {
            const { emailId } = request.params;
            const { isStarred } = request.body;

            await db.update(emails)
                .set({ isStarred })
                .where(eq(emails.id, Number(emailId)));

            return { success: true };
        }
    );

    // Get Public Key (for encryption before sending)
    server.get(
        '/keys/:username',
        {
            schema: {
                params: z.object({
                    username: z.string(),
                }),
            },
        },
        async (request, reply) => {
            const { username } = request.params;

            const [user] = await db.select().from(users).where(eq(users.username, username)).limit(1);
            if (!user) {
                return reply.status(404).send({ error: 'User not found' });
            }

            return { publicKey: user.publicKey };
        }
    );
}
