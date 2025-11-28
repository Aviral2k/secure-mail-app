import sodium from 'sodium-native';

// Generate a random key pair for X25519
export function generateKeyPair() {
    const publicKey = Buffer.alloc(sodium.crypto_box_PUBLICKEYBYTES);
    const secretKey = Buffer.alloc(sodium.crypto_box_SECRETKEYBYTES);
    sodium.crypto_box_keypair(publicKey, secretKey);
    return {
        publicKey: publicKey.toString('base64'),
        secretKey: secretKey.toString('base64'),
    };
}

// Hash password using Argon2id
export async function hashPassword(password: string): Promise<string> {
    const out = Buffer.alloc(sodium.crypto_pwhash_STRBYTES);
    const passwd = Buffer.from(password);

    return new Promise((resolve, reject) => {
        sodium.crypto_pwhash_str_async(
            out,
            passwd,
            sodium.crypto_pwhash_OPSLIMIT_INTERACTIVE,
            sodium.crypto_pwhash_MEMLIMIT_INTERACTIVE,
            (err) => {
                if (err) reject(err);
                else resolve(out.toString());
            }
        );
    });
}

// Verify password
export async function verifyPassword(hash: string, password: string): Promise<boolean> {
    const hashBuf = Buffer.from(hash);
    const passwdBuf = Buffer.from(password);

    return new Promise((resolve, reject) => {
        sodium.crypto_pwhash_str_verify_async(hashBuf, passwdBuf, (err, result) => {
            if (err) reject(err);
            else resolve(result);
        });
    });
}

// Encrypt message using XChaCha20-Poly1305 (via crypto_box_seal for anonymous sending)
export function encryptMessage(recipientPublicKeyBase64: string, message: string): string {
    const recipientPublicKey = Buffer.from(recipientPublicKeyBase64, 'base64');
    const messageBuf = Buffer.from(message);
    const ciphertext = Buffer.alloc(messageBuf.length + sodium.crypto_box_SEALBYTES);

    sodium.crypto_box_seal(ciphertext, messageBuf, recipientPublicKey);

    return ciphertext.toString('base64');
}

// Decrypt message
export function decryptMessage(recipientPublicKeyBase64: string, recipientSecretKeyBase64: string, ciphertextBase64: string): string | null {
    const recipientPublicKey = Buffer.from(recipientPublicKeyBase64, 'base64');
    const recipientSecretKey = Buffer.from(recipientSecretKeyBase64, 'base64');
    const ciphertext = Buffer.from(ciphertextBase64, 'base64');
    const message = Buffer.alloc(ciphertext.length - sodium.crypto_box_SEALBYTES);

    const success = sodium.crypto_box_seal_open(message, ciphertext, recipientPublicKey, recipientSecretKey);

    if (!success) return null;
    return message.toString();
}
