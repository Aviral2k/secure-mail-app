declare module 'sodium-native' {
    export const crypto_box_PUBLICKEYBYTES: number;
    export const crypto_box_SECRETKEYBYTES: number;
    export const crypto_box_SEALBYTES: number;
    export const crypto_pwhash_STRBYTES: number;
    export const crypto_pwhash_OPSLIMIT_INTERACTIVE: number;
    export const crypto_pwhash_MEMLIMIT_INTERACTIVE: number;

    export function crypto_box_keypair(publicKey: Buffer, secretKey: Buffer): void;
    export function crypto_pwhash_str_async(out: Buffer, passwd: Buffer, opslimit: number, memlimit: number, callback: (err: Error | null) => void): void;
    export function crypto_pwhash_str_verify_async(hash: Buffer, passwd: Buffer, callback: (err: Error | null, result: boolean) => void): void;
    export function crypto_box_seal(ciphertext: Buffer, message: Buffer, publicKey: Buffer): void;
    export function crypto_box_seal_open(message: Buffer, ciphertext: Buffer, publicKey: Buffer, secretKey: Buffer): boolean;
}
