type LogLevel = 'debug' | 'info' | 'warn' | 'error';

export interface LogSink {
  log(level: LogLevel, namespace: string, message: string, meta?: Record<string, unknown>): void;
}

class ConsoleSink implements LogSink {
  log(level: LogLevel, namespace: string, message: string, meta?: Record<string, unknown>): void {
    const prefix = `[${namespace}]`;
    const args = meta ? [prefix, message, meta] : [prefix, message];
    switch (level) {
      case 'debug':
        if (__DEV__) console.debug(...args);
        return;
      case 'info':
        console.info(...args);
        return;
      case 'warn':
        console.warn(...args);
        return;
      case 'error':
        console.error(...args);
        return;
    }
  }
}

/**
 * Thin abstraction over the log sink so a real crash-reporting/observability
 * SDK (Sentry, Bugsnag, etc.) can be dropped in later without touching call sites.
 */
class Logger {
  private sink: LogSink = new ConsoleSink();

  setSink(sink: LogSink): void {
    this.sink = sink;
  }

  child(namespace: string): NamespacedLogger {
    return new NamespacedLogger(this, namespace);
  }

  write(level: LogLevel, namespace: string, message: string, meta?: Record<string, unknown>): void {
    this.sink.log(level, namespace, message, meta);
  }
}

export class NamespacedLogger {
  constructor(
    private readonly root: Logger,
    private readonly namespace: string,
  ) {}

  debug(message: string, meta?: Record<string, unknown>): void {
    this.root.write('debug', this.namespace, message, meta);
  }

  info(message: string, meta?: Record<string, unknown>): void {
    this.root.write('info', this.namespace, message, meta);
  }

  warn(message: string, meta?: Record<string, unknown>): void {
    this.root.write('warn', this.namespace, message, meta);
  }

  error(message: string, meta?: Record<string, unknown>): void {
    this.root.write('error', this.namespace, message, meta);
  }
}

export const logger = new Logger();
