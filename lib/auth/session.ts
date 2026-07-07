import { compare, hash } from 'bcryptjs';
import { SignJWT, jwtVerify } from 'jose';
import { cookies } from 'next/headers';
import { NewUser } from '@/lib/db/schema';
import { cache } from 'react';

const key = new TextEncoder().encode(process.env.AUTH_SECRET);

/**
 * ⚡ OPTIMIZATION: Memoize helper for request-level caching.
 * Uses React's `cache()` to deduplicate operations within a single request lifecycle.
 * Falls back to a plain function in environments where `cache()` is unavailable (e.g., Edge Runtime / Middleware).
 */
const memoize =
  typeof cache === 'function'
    ? (cache as <T extends Function>(fn: T) => T)
    : <T extends Function>(fn: T) => fn;
const SALT_ROUNDS = 10;

export async function hashPassword(password: string) {
  return hash(password, SALT_ROUNDS);
}

export async function comparePasswords(
  plainTextPassword: string,
  hashedPassword: string
) {
  return compare(plainTextPassword, hashedPassword);
}

type SessionData = {
  user: { id: number };
  expires: string;
};

export async function signToken(payload: SessionData) {
  return await new SignJWT(payload)
    .setProtectedHeader({ alg: 'HS256' })
    .setIssuedAt()
    .setExpirationTime('1 day from now')
    .sign(key);
}

/**
 * ⚡ OPTIMIZATION: Memoized JWT verification.
 * Prevents redundant cryptographic operations when multiple parts of a request need to verify the session.
 */
export const verifyToken = memoize(async (input: string) => {
  const { payload } = await jwtVerify(input, key, {
    algorithms: ['HS256'],
  });
  return payload as SessionData;
});

export async function getSession() {
  const session = (await cookies()).get('session')?.value;
  if (!session) return null;
  return await verifyToken(session);
}

export async function setSession(user: NewUser) {
  const expiresInOneDay = new Date(Date.now() + 24 * 60 * 60 * 1000);
  const session: SessionData = {
    user: { id: user.id! },
    expires: expiresInOneDay.toISOString(),
  };
  const encryptedSession = await signToken(session);
  (await cookies()).set('session', encryptedSession, {
    expires: expiresInOneDay,
    httpOnly: true,
    secure: true,
    sameSite: 'lax',
  });
}
