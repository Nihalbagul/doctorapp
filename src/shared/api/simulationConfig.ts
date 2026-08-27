function envNumber(name: string, fallback: number): number {
  const raw = process.env[name];
  if (!raw) return fallback;
  const parsed = Number(raw);
  return Number.isFinite(parsed) ? parsed : fallback;
}

/**
 * All values are overridable via EXPO_PUBLIC_* env vars (see .env.example) so
 * QA/tests can dial reliability behavior without touching code — e.g. set
 * EXPO_PUBLIC_FAILURE_RATE=0 for deterministic E2E runs, or =1 to prove the
 * error UI paths work.
 */
export const simulationConfig = {
  minLatencyMs: envNumber('EXPO_PUBLIC_MIN_LATENCY_MS', 150),
  maxLatencyMs: envNumber('EXPO_PUBLIC_MAX_LATENCY_MS', 600),
  timeoutMs: envNumber('EXPO_PUBLIC_TIMEOUT_MS', 5000),
  failureRate: envNumber('EXPO_PUBLIC_FAILURE_RATE', 0.05),
  malformedRate: envNumber('EXPO_PUBLIC_MALFORMED_RATE', 0.03),
  timeoutRate: envNumber('EXPO_PUBLIC_TIMEOUT_RATE', 0.02),
};
