export abstract class ApiError extends Error {
  abstract readonly code: string;
  abstract readonly retryable: boolean;
}

export class NetworkTimeoutError extends ApiError {
  readonly code = 'NETWORK_TIMEOUT';
  readonly retryable = true;
  constructor(message = 'The request timed out.') {
    super(message);
    this.name = 'NetworkTimeoutError';
  }
}

export class NetworkFailureError extends ApiError {
  readonly code = 'NETWORK_FAILURE';
  readonly retryable = true;
  constructor(message = 'A network error occurred.') {
    super(message);
    this.name = 'NetworkFailureError';
  }
}

export class InvalidResponseError extends ApiError {
  readonly code = 'INVALID_RESPONSE';
  readonly retryable = false;
  constructor(
    message = 'The server returned an unexpected response.',
    public readonly cause?: unknown,
  ) {
    super(message);
    this.name = 'InvalidResponseError';
  }
}

export class AuthExpiredError extends ApiError {
  readonly code = 'AUTH_EXPIRED';
  readonly retryable = false;
  constructor(message = 'Your session has expired.') {
    super(message);
    this.name = 'AuthExpiredError';
  }
}

export function isApiError(error: unknown): error is ApiError {
  return error instanceof ApiError;
}
