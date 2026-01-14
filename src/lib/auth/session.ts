import { pool } from "$lib/auth/postgres";
import 'dotenv/config';

const sessionExpirySeconds = 60 * 60 * 24 * 7; // 7 days
const activityExpirySeconds = 60 * 60; // 1 hour

export interface Session {
    id: string;
    secretHash: Uint8Array;
    createdAt: Date;
    lastVerifiedAt: Date;
}

export interface SessionWithToken extends Session {
    token: string;
}

function generateSecureRandomString(): string {
    const alphabet = "abcdefghijkmnpqrstuvwxyz23456789";

    const bytes = new Uint8Array(24);
    crypto.getRandomValues(bytes);

    let id = "";
    for (let i = 0; i < bytes.length; i++) {
        id += alphabet[bytes[i] >> 3];
    }
    return id;
}

async function hashSecret(secret: string): Promise<Uint8Array> {
    const secretBytes = new TextEncoder().encode(secret);
    const secretHashBuffer = await crypto.subtle.digest("SHA-256", secretBytes);
    return new Uint8Array(secretHashBuffer);
}

async function createSession(): Promise<SessionWithToken> {
    const now = new Date();
    
    const id = generateSecureRandomString();
    const secret = generateSecureRandomString();
    const secretHash = await hashSecret(secret);

    const token = id + "." + secret;

    const session: SessionWithToken = {
        id,
        secretHash,
        createdAt: now,
        lastVerifiedAt: now,
        token
    };

    await pool.query(
        "INSERT INTO session (id, secret_hash, created_at) VALUES ($1, $2, $3)",
        [session.id, session.secretHash, Math.floor(session.createdAt.getTime() / 1000)]
    )

    return session;
}

async function getSession(sessionId: string): Promise<Session | null> {
    const now = new Date();

    const res = await pool.query(
        "SELECT id, secret_hash, last_verified_at, created_at FROM session WHERE id = $1",
        [sessionId]
    );

    if (res.rowCount !== 1) {
        return null;
    }

    const row = res.rows[0];
    const session: Session = {
        id: row[0],
        secretHash: row[1],
        createdAt: new Date(row[2] * 1000),
        lastVerifiedAt: new Date(row[3] * 1000),
    };

    if (now.getTime() - session.createdAt.getTime() >= sessionExpirySeconds * 1000) {
        await deleteSession(sessionId);
        return null;
    }

    return session;
}

async function deleteSession(sessionId: string): Promise<void> {
    await pool.query(
        "DELETE FROM session WHERE id = $1",
        [sessionId]
    );
}

function constantTimeEqual(a: Uint8Array, b: Uint8Array): boolean {
	if (a.byteLength !== b.byteLength) {
		return false;
	}
	let c = 0;
	for (let i = 0; i < a.byteLength; i++) {
		c |= a[i] ^ b[i];
	}
	return c === 0;
}

async function validateSessionToken(token: string): Promise<Session | null> {
    const now = new Date();

    const parts = token.split(".");
    if (parts.length !== 2) {
        return null;
    }
    const sessionId = parts[0];
    const sessionSecret = parts[1];

    const session = await getSession(sessionId);
    if (!session) {
        return null;
    }

    const tokenSecretHash = await hashSecret(sessionSecret);
    const validSecret = constantTimeEqual(tokenSecretHash, session.secretHash);

    if (!validSecret) {
        return null;
    }

    if (now.getTime() - session.lastVerifiedAt.getTime() >= activityExpirySeconds * 1000) {
        session.lastVerifiedAt = now;
        await pool.query(
            "UPDATE session SET last_verified_at = $1 WHERE id = $2",
            [Math.floor(session.lastVerifiedAt.getTime() / 1000), session.id]
        );
    }

    return session;
}