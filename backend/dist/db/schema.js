"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.emails = exports.users = void 0;
const pg_core_1 = require("drizzle-orm/pg-core");
exports.users = (0, pg_core_1.pgTable)('users', {
    id: (0, pg_core_1.serial)('id').primaryKey(),
    uuid: (0, pg_core_1.uuid)('uuid').defaultRandom().notNull(),
    username: (0, pg_core_1.text)('username').unique().notNull(), // e.g., alice.eth
    publicKey: (0, pg_core_1.text)('public_key').notNull(), // For E2E encryption
    passwordHash: (0, pg_core_1.text)('password_hash').notNull(), // Argon2id hash
    createdAt: (0, pg_core_1.timestamp)('created_at').defaultNow(),
});
exports.emails = (0, pg_core_1.pgTable)('emails', {
    id: (0, pg_core_1.serial)('id').primaryKey(),
    senderId: (0, pg_core_1.text)('sender_id').notNull(), // Can be internal ID or external address
    recipientId: (0, pg_core_1.text)('recipient_id').notNull(),
    encryptedSubject: (0, pg_core_1.text)('encrypted_subject').notNull(), // Base64 encoded encrypted string
    encryptedBody: (0, pg_core_1.text)('encrypted_body').notNull(), // Base64 encoded encrypted string
    isRead: (0, pg_core_1.boolean)('is_read').default(false),
    isStarred: (0, pg_core_1.boolean)('is_starred').default(false),
    createdAt: (0, pg_core_1.timestamp)('created_at').defaultNow(),
});
