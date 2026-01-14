import { hash, verify } from '@node-rs/argon2';
import { pool } from '$lib/auth/postgres';

export async function hashPassword(password: string): Promise<string> {
    return await hash(password, {
        memoryCost: 16384,
        timeCost: 3,
        parallelism: 1,
        outputLen: 32,
    });
}

export async function verifyPassword(hash: string, password: string): Promise<boolean> {
    return await verify(hash, password);
}