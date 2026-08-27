import * as SecureStore from 'expo-secure-store';

import { logger } from '@/shared/logging/logger';

import { AuthExpiredError } from './errors';

const log = logger.child('session');

const TOKEN_KEY = 'amrutam.session.token';
const SESSION_TTL_MS = 10 * 60 * 1000; // 10 minutes — deliberately short to make expiry demoable

interface SessionRecord {
  token: string;
  issuedAt: number;
}

let cached: SessionRecord | null = null;

function makeToken(): string {
  return `mock-token-${Date.now()}-${Math.floor(Math.random() * 1e6)}`;
}

async function persist(record: SessionRecord): Promise<void> {
  cached = record;
  try {
    await SecureStore.setItemAsync(TOKEN_KEY, JSON.stringify(record));
  } catch (error) {
    // SecureStore can be unavailable in some environments (e.g. web) — session
    // still works in-memory for the current process.
    log.warn('Failed to persist session to SecureStore', { error: String(error) });
  }
}

export async function ensureSession(): Promise<SessionRecord> {
  if (cached) return cached;
  try {
    const raw = await SecureStore.getItemAsync(TOKEN_KEY);
    if (raw) {
      cached = JSON.parse(raw) as SessionRecord;
      return cached;
    }
  } catch (error) {
    log.warn('Failed to read session from SecureStore', { error: String(error) });
  }
  const record: SessionRecord = { token: makeToken(), issuedAt: Date.now() };
  await persist(record);
  return record;
}

export async function refreshSession(): Promise<SessionRecord> {
  const record: SessionRecord = { token: makeToken(), issuedAt: Date.now() };
  await persist(record);
  log.info('Session refreshed');
  return record;
}

export function isSessionExpired(record: SessionRecord, now = Date.now()): boolean {
  return now - record.issuedAt > SESSION_TTL_MS;
}

export async function assertSessionValid(): Promise<void> {
  const record = await ensureSession();
  if (isSessionExpired(record)) {
    throw new AuthExpiredError();
  }
}
