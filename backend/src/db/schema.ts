import { pgTable, serial, text, timestamp, boolean, uuid } from 'drizzle-orm/pg-core';

export const users = pgTable('users', {
    id: serial('id').primaryKey(),
    uuid: uuid('uuid').defaultRandom().notNull(),
    username: text('username').unique().notNull(), // e.g., alice.eth
    publicKey: text('public_key').notNull(), // For E2E encryption
    passwordHash: text('password_hash').notNull(), // Argon2id hash
    createdAt: timestamp('created_at').defaultNow(),
});

export const emails = pgTable('emails', {
    id: serial('id').primaryKey(),
    senderId: text('sender_id').notNull(), // Can be internal ID or external address
    recipientId: text('recipient_id').notNull(),
    encryptedSubject: text('encrypted_subject').notNull(), // Base64 encoded encrypted string
    encryptedBody: text('encrypted_body').notNull(), // Base64 encoded encrypted string
    isRead: boolean('is_read').default(false),
    isStarred: boolean('is_starred').default(false),
    createdAt: timestamp('created_at').defaultNow(),
});
