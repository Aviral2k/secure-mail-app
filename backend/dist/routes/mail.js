"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.mailRoutes = mailRoutes;
const zod_1 = require("zod");
const db_1 = require("../db");
const schema_1 = require("../db/schema");
const drizzle_orm_1 = require("drizzle-orm");
async function mailRoutes(app) {
    const server = app.withTypeProvider();
    // Send Email
    server.post('/send', {
        schema: {
            body: zod_1.z.object({
                senderId: zod_1.z.string(),
                recipientUsername: zod_1.z.string(),
                encryptedSubject: zod_1.z.string(),
                encryptedBody: zod_1.z.string(),
            }),
        },
    }, async (request, reply) => {
        const { senderId, recipientUsername, encryptedSubject, encryptedBody } = request.body;
        // Find recipient
        const [recipient] = await db_1.db.select().from(schema_1.users).where((0, drizzle_orm_1.eq)(schema_1.users.username, recipientUsername)).limit(1);
        if (!recipient) {
            return reply.status(404).send({ error: 'Recipient not found' });
        }
        // Store encrypted email
        const [newEmail] = await db_1.db.insert(schema_1.emails).values({
            senderId,
            recipientId: String(recipient.id),
            encryptedSubject,
            encryptedBody,
        }).returning();
        // Notify via WebSocket
        server.notifyUser(recipient.uuid, { type: 'NEW_EMAIL', email: newEmail });
        return newEmail;
    });
    // Get Inbox
    server.get('/inbox/:userId', {
        schema: {
            params: zod_1.z.object({
                userId: zod_1.z.string(),
            }),
        },
    }, async (request, reply) => {
        const { userId } = request.params;
        const inbox = await db_1.db.select().from(schema_1.emails)
            .where((0, drizzle_orm_1.eq)(schema_1.emails.recipientId, userId))
            .orderBy((0, drizzle_orm_1.desc)(schema_1.emails.createdAt));
        return inbox;
    });
    // Toggle Star
    server.put('/:emailId/star', {
        schema: {
            params: zod_1.z.object({
                emailId: zod_1.z.string(),
            }),
            body: zod_1.z.object({
                isStarred: zod_1.z.boolean(),
            }),
        },
    }, async (request, reply) => {
        const { emailId } = request.params;
        const { isStarred } = request.body;
        await db_1.db.update(schema_1.emails)
            .set({ isStarred })
            .where((0, drizzle_orm_1.eq)(schema_1.emails.id, Number(emailId)));
        return { success: true };
    });
    // Get Public Key (for encryption before sending)
    server.get('/keys/:username', {
        schema: {
            params: zod_1.z.object({
                username: zod_1.z.string(),
            }),
        },
    }, async (request, reply) => {
        const { username } = request.params;
        const [user] = await db_1.db.select().from(schema_1.users).where((0, drizzle_orm_1.eq)(schema_1.users.username, username)).limit(1);
        if (!user) {
            return reply.status(404).send({ error: 'User not found' });
        }
        return { publicKey: user.publicKey };
    });
}
