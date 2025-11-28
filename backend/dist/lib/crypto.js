"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.generateKeyPair = generateKeyPair;
exports.hashPassword = hashPassword;
exports.verifyPassword = verifyPassword;
exports.encryptMessage = encryptMessage;
exports.decryptMessage = decryptMessage;
const sodium_native_1 = __importDefault(require("sodium-native"));
// Generate a random key pair for X25519
function generateKeyPair() {
    const publicKey = Buffer.alloc(sodium_native_1.default.crypto_box_PUBLICKEYBYTES);
    const secretKey = Buffer.alloc(sodium_native_1.default.crypto_box_SECRETKEYBYTES);
    sodium_native_1.default.crypto_box_keypair(publicKey, secretKey);
    return {
        publicKey: publicKey.toString('base64'),
        secretKey: secretKey.toString('base64'),
    };
}
// Hash password using Argon2id
async function hashPassword(password) {
    const out = Buffer.alloc(sodium_native_1.default.crypto_pwhash_STRBYTES);
    const passwd = Buffer.from(password);
    return new Promise((resolve, reject) => {
        sodium_native_1.default.crypto_pwhash_str_async(out, passwd, sodium_native_1.default.crypto_pwhash_OPSLIMIT_INTERACTIVE, sodium_native_1.default.crypto_pwhash_MEMLIMIT_INTERACTIVE, (err) => {
            if (err)
                reject(err);
            else
                resolve(out.toString());
        });
    });
}
// Verify password
async function verifyPassword(hash, password) {
    const hashBuf = Buffer.from(hash);
    const passwdBuf = Buffer.from(password);
    return new Promise((resolve, reject) => {
        sodium_native_1.default.crypto_pwhash_str_verify_async(hashBuf, passwdBuf, (err, result) => {
            if (err)
                reject(err);
            else
                resolve(result);
        });
    });
}
// Encrypt message using XChaCha20-Poly1305 (via crypto_box_seal for anonymous sending)
function encryptMessage(recipientPublicKeyBase64, message) {
    const recipientPublicKey = Buffer.from(recipientPublicKeyBase64, 'base64');
    const messageBuf = Buffer.from(message);
    const ciphertext = Buffer.alloc(messageBuf.length + sodium_native_1.default.crypto_box_SEALBYTES);
    sodium_native_1.default.crypto_box_seal(ciphertext, messageBuf, recipientPublicKey);
    return ciphertext.toString('base64');
}
// Decrypt message
function decryptMessage(recipientPublicKeyBase64, recipientSecretKeyBase64, ciphertextBase64) {
    const recipientPublicKey = Buffer.from(recipientPublicKeyBase64, 'base64');
    const recipientSecretKey = Buffer.from(recipientSecretKeyBase64, 'base64');
    const ciphertext = Buffer.from(ciphertextBase64, 'base64');
    const message = Buffer.alloc(ciphertext.length - sodium_native_1.default.crypto_box_SEALBYTES);
    const success = sodium_native_1.default.crypto_box_seal_open(message, ciphertext, recipientPublicKey, recipientSecretKey);
    if (!success)
        return null;
    return message.toString();
}
