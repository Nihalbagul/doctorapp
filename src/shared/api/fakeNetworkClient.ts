import type { z } from 'zod';

import { logger } from '@/shared/logging/logger';

import { InvalidResponseError, NetworkFailureError, NetworkTimeoutError } from './errors';
import { assertSessionValid } from './session';
import { simulationConfig } from './simulationConfig';

const log = logger.child('network');

export interface RequestConfig<T> {
  /** Human-readable key used for logging, e.g. "doctors.list" */
  key: string;
  /** Synchronous or async function producing the "server" payload from the in-memory mock DB */
  run: () => T | Promise<T>;
  /** Validated against the payload — this is what actually catches invalid/partial responses */
  schema: z.ZodType<T>;
  /** Mutations skip payload corruption injection — corrupting a write acknowledgement isn't meaningful */
  skipCorruption?: boolean;
}

function delay(ms: number): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

function randomLatency(): number {
  const { minLatencyMs, maxLatencyMs } = simulationConfig;
  return minLatencyMs + Math.random() * Math.max(0, maxLatencyMs - minLatencyMs);
}

/** Mutates a valid payload to simulate a partial response, wrong shape, or corrupt JSON. */
function maybeCorrupt(value: unknown): unknown {
  if (Math.random() >= simulationConfig.malformedRate) return value;

  const kind = Math.floor(Math.random() * 3);
  if (kind === 0) return '<<not-valid-json-shape>>';
  if (kind === 1 && value && typeof value === 'object') {
    if (Array.isArray(value)) return value.slice(0, Math.max(0, value.length - 1));
    const clone: Record<string, unknown> = { ...(value as Record<string, unknown>) };
    const keys = Object.keys(clone);
    if (keys.length > 0) delete clone[keys[Math.floor(Math.random() * keys.length)]];
    return clone;
  }
  return null;
}

/**
 * The single entry point every module's API layer calls through. Simulates a
 * real network boundary end to end: auth/session expiry, latency, timeouts,
 * random failures, and partial/invalid payloads — all validated with zod so
 * "invalid response" is an actual enforced code path, not just documentation.
 */
export async function request<T>(config: RequestConfig<T>): Promise<T> {
  await assertSessionValid();

  const latency = randomLatency();
  log.debug(`-> ${config.key}`, { latencyMs: Math.round(latency) });

  const race = await Promise.race([
    delay(latency).then(() => 'settled' as const),
    delay(simulationConfig.timeoutMs).then(() => 'timeout' as const),
  ]);

  if (race === 'timeout' || Math.random() < simulationConfig.timeoutRate) {
    log.warn(`x ${config.key} timed out`);
    throw new NetworkTimeoutError();
  }

  if (Math.random() < simulationConfig.failureRate) {
    log.warn(`x ${config.key} failed`);
    throw new NetworkFailureError();
  }

  const raw = await config.run();
  const candidate = config.skipCorruption ? raw : maybeCorrupt(raw);

  const parsed = config.schema.safeParse(candidate);
  if (!parsed.success) {
    log.error(`x ${config.key} returned an invalid payload`, { issues: parsed.error.issues });
    throw new InvalidResponseError(`Invalid response shape for "${config.key}"`, parsed.error);
  }

  log.debug(`<- ${config.key} ok`);
  return parsed.data;
}
