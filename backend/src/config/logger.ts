type LogLevel = 'info' | 'warn' | 'error' | 'debug';

function writeLog(level: LogLevel, message: string, meta?: Record<string, unknown>): void {
  if (process.env.NODE_ENV === 'test' && level === 'debug') {
    return;
  }

  const entry = {
    timestamp: new Date().toISOString(),
    level,
    message,
    ...(meta ? { meta } : {}),
  };

  const serialized = JSON.stringify(entry);
  if (level === 'error') {
    console.error(serialized);
  } else if (level === 'warn') {
    console.warn(serialized);
  } else {
    console.log(serialized);
  }
}

export const logger = {
  info: (message: string, meta?: Record<string, unknown>): void => writeLog('info', message, meta),
  warn: (message: string, meta?: Record<string, unknown>): void => writeLog('warn', message, meta),
  error: (message: string, meta?: Record<string, unknown>): void =>
    writeLog('error', message, meta),
  debug: (message: string, meta?: Record<string, unknown>): void =>
    writeLog('debug', message, meta),
};
